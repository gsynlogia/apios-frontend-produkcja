import { type NextRequest, NextResponse } from "next/server";
import { ContactMessage, ValidationError } from "@/domain/contact";
import { LicznikZgloszen } from "@/domain/rate-limit";
import { MailerError, PostmarkMailer } from "@/lib/postmark";
import { TurnstileVerifier } from "@/lib/turnstile";

/**
 * Przyjmuje zgłoszenie z formularza kontaktowego i wysyła je pocztą.
 *
 * Kolejność bram jest celowa i idzie od najtańszej do najdroższej:
 *   1. tempo zgłoszeń z jednego adresu (pamięć procesu),
 *   2. potwierdzenie Cloudflare Turnstile (jedno wywołanie sieciowe),
 *   3. walidacja pól (nic nie kosztuje, ale bez sensu robić ją botowi),
 *   4. dopiero wtedy wysyłka listu.
 *
 * Serwis nie ma bazy danych — zgłoszenie żyje wyłącznie jako list w skrzynce.
 * To świadome: nie przechowujemy danych osobowych, których nie musimy mieć.
 */

// Trasa czyta nagłówki żądania, więc nie wolno jej prerenderować.
export const dynamic = "force-dynamic";

// Dziesięć zgłoszeń na dziesięć minut: człowiekowi wystarczy z zapasem, a przy
// jednym łączu firmowym cały zespół dzieli ten sam adres. Automat i tak odpada
// wcześniej — na potwierdzeniu Turnstile.
const LIMIT_ZGLOSZEN = 10;
const OKNO_LIMITU_MS = 10 * 60 * 1000;

/** Licznik żyje tyle, co proces — jeden kontener, jedna pamięć. */
const licznik = new LicznikZgloszen({ limit: LIMIT_ZGLOSZEN, oknoMs: OKNO_LIMITU_MS });

/** Wartość zmiennej środowiskowej albo wyjątek — brak sekretu ma być głośny. */
function zmienna(nazwa: string): string {
  const wartosc = process.env[nazwa];
  if (wartosc === undefined || wartosc === "") {
    throw new Error(`Brak zmiennej środowiskowej ${nazwa}.`);
  }
  return wartosc;
}

/**
 * Adres nadawcy widziany przez serwer.
 *
 * Ruch idzie przez nginx, więc adres siedzi w nagłówku przekazanym przez proxy.
 * Bierzemy pierwszy wpis z listy — kolejne dopisują pośrednicy po drodze.
 */
function adresNadawcy(request: NextRequest): string {
  const przekazany = request.headers.get("x-forwarded-for");
  return przekazany?.split(",")[0]?.trim() ?? "nieznany";
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const adres = adresNadawcy(request);

  if (!licznik.przyjmij(adres)) {
    return NextResponse.json({ blad: "limit" }, { status: 429 });
  }

  let dane: Record<string, unknown>;
  try {
    dane = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ blad: "format" }, { status: 400 });
  }

  try {
    const weryfikator = new TurnstileVerifier(zmienna("TURNSTILE_SECRET_KEY"));
    const znacznik = typeof dane.turnstile === "string" ? dane.turnstile : "";
    if (!(await weryfikator.sprawdz(znacznik, adres))) {
      return NextResponse.json({ blad: "weryfikacja" }, { status: 403 });
    }

    const zgloszenie = ContactMessage.utworz(dane);
    const poczta = new PostmarkMailer(zmienna("POSTMARK_SERVER_TOKEN"));
    await poczta.wyslij({
      od: zmienna("KONTAKT_NADAWCA"),
      do: zmienna("KONTAKT_ODBIORCA"),
      kopiaUkryta: process.env.KONTAKT_KOPIA || undefined,
      // Odpowiedź ma iść wprost do człowieka, który wypełnił formularz.
      odpowiedzDo: zgloszenie.email,
      temat: `[apios.pl] ${zgloszenie.temat}`,
      tresc: zgloszenie.tresc(),
    });

    return NextResponse.json({ ok: true });
  } catch (blad) {
    if (blad instanceof ValidationError) {
      return NextResponse.json({ blad: "walidacja", pola: blad.pola }, { status: 400 });
    }
    // Do dziennika trafia sam powód — bez treści zgłoszenia i bez danych osobowych.
    console.error(
      "[kontakt] zgłoszenie nieobsłużone:",
      blad instanceof MailerError || blad instanceof Error ? blad.message : "nieznany błąd",
    );
    return NextResponse.json({ blad: "serwer" }, { status: 500 });
  }
}
