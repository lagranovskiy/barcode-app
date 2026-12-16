import { Spieltyp } from 'src/app/model/spieltyp.enum';

export type Sprache = 'ru' | 'de';

export interface Texte {
  spiele: { [typ in Spieltyp]: { titel: string; beschreibung: string } };
  spielWaehlen: string;
  spielBeginnen: string;
  startseite: string;
  rekorde: string;
  keineRekorde: string;
  sekundenKurz: string;
  werSpielt: string;
  deinName: string;
  deinAlter: string;
  nameFehlt: string;
  alterFehlt: string;
  bereit: string;
  nochmal: string;
  treffer: string;
  punkte: string;
  punkteTitel: string;
  deinErgebnis: string;
  richtig: string;
  falsch: string;
  nochUebrig: string;
  sekunden: string;
  platz: string;
  name: string;
  alter: string;
  datum: string;
  statistikLeeren: string;
  einstellungen: string;
  maxVerlaengerung: string;
  /** Beschriftung je Stufe, passend zu VERLAENGERUNGEN */
  verlaengerungen: string[];
  verlaengerungHilfe: string;
  verlaengerungUnbegrenztHilfe: string;
  einstellungenGeltung: string;
}

export const TEXTE: { [sprache in Sprache]: Texte } = {
  ru: {
    spiele: {
      [Spieltyp.FRUECHTE_DES_GEISTES]: {
        titel: 'Плоды духа и дела плоти',
        beschreibung:
          'Научись быстро отличать то что является в нашей жизни плодом духа и что делом плоти.',
      },
      [Spieltyp.SAUBER_UNSAUBER]: {
        titel: 'Чистое и нечистое',
        beschreibung:
          'Нас каждый день окружает очень много вещей. Нужно научиться отличать чистое от нечистого',
      },
      [Spieltyp.APOSTELN]: {
        titel: 'Апостолы',
        beschreibung: 'А вы знаете апостолов Иисуса Христа?',
      },
    },
    spielWaehlen: 'Выбери игру',
    spielBeginnen: 'Начать игру',
    startseite: 'На главную',
    rekorde: 'Рекорды',
    keineRekorde: 'Пока нет рекордов. Сыграй первую игру!',
    sekundenKurz: 'сек',
    werSpielt: 'Кто будет играть?',
    deinName: 'Твое имя',
    deinAlter: 'Твой возраст',
    nameFehlt: 'Имя вводить нужно обязательно',
    alterFehlt: 'Возраст вводить нужно обязательно',
    bereit: 'Я готов',
    nochmal: 'Сыграть ещё раз',
    treffer: 'Попадание',
    punkte: 'очков',
    punkteTitel: 'Очки',
    deinErgebnis: 'Твой результат',
    richtig: 'верно',
    falsch: 'ошибки',
    nochUebrig: 'Осталось',
    sekunden: 'секунд',
    platz: 'Место',
    name: 'Имя',
    alter: 'Возраст',
    datum: 'Дата',
    statistikLeeren: 'Очистить статистику',
    einstellungen: 'Настройки',
    maxVerlaengerung: 'Максимальное продление игры',
    verlaengerungen: ['1 минута', '2 минуты', '3 минуты', '4 минуты', 'Без ограничений'],
    verlaengerungHilfe:
      'Столько времени можно всего добавить к игре кодами «Дополнительное время». Потом эти коды больше не появляются, и игра идёт до конца.',
    verlaengerungUnbegrenztHilfe:
      'Коды «Дополнительное время» появляются всегда. Игра может длиться сколько угодно.',
    einstellungenGeltung: 'Действует для всех игр в этом браузере, начиная со следующей игры.',
  },
  de: {
    spiele: {
      [Spieltyp.FRUECHTE_DES_GEISTES]: {
        titel: 'Früchte des Geistes und Werke des Fleisches',
        beschreibung:
          'Lerne schnell zu unterscheiden, was in unserem Leben Frucht des Geistes und was Werk des Fleisches ist.',
      },
      [Spieltyp.SAUBER_UNSAUBER]: {
        titel: 'Rein und unrein',
        beschreibung:
          'Jeden Tag umgeben uns sehr viele Dinge. Lerne, das Reine vom Unreinen zu unterscheiden.',
      },
      [Spieltyp.APOSTELN]: {
        titel: 'Die Apostel',
        beschreibung: 'Kennst du die Apostel Jesu Christi?',
      },
    },
    spielWaehlen: 'Wähle ein Spiel',
    spielBeginnen: 'Spiel beginnen',
    startseite: 'Zur Startseite',
    rekorde: 'Rekorde',
    keineRekorde: 'Noch keine Rekorde. Spiel die erste Runde!',
    sekundenKurz: 'Sek.',
    werSpielt: 'Wer spielt?',
    deinName: 'Dein Name',
    deinAlter: 'Dein Alter',
    nameFehlt: 'Bitte gib deinen Namen ein',
    alterFehlt: 'Bitte gib dein Alter ein',
    bereit: 'Ich bin bereit',
    nochmal: 'Nochmal spielen',
    treffer: 'Treffer',
    punkte: 'Punkte',
    punkteTitel: 'Punkte',
    deinErgebnis: 'Dein Ergebnis',
    richtig: 'richtig',
    falsch: 'falsch',
    nochUebrig: 'Noch',
    sekunden: 'Sekunden',
    platz: 'Platz',
    name: 'Name',
    alter: 'Alter',
    datum: 'Datum',
    statistikLeeren: 'Statistik leeren',
    einstellungen: 'Einstellungen',
    maxVerlaengerung: 'Maximale Spielverlängerung',
    verlaengerungen: ['1 Minute', '2 Minuten', '3 Minuten', '4 Minuten', 'Unbegrenzt'],
    verlaengerungHilfe:
      'So viel Zeit kann „Extra Zeit“ ein Spiel insgesamt verlängern. Danach erscheinen diese Codes nicht mehr, und das Spiel läuft aus.',
    verlaengerungUnbegrenztHilfe:
      '„Extra Zeit“ erscheint immer wieder. Ein Spiel kann beliebig lange dauern.',
    einstellungenGeltung: 'Gilt für alle Spiele in diesem Browser, ab dem nächsten Spiel.',
  },
};
