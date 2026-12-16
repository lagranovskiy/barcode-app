import { Spieltyp } from 'src/app/model/spieltyp.enum';

export type Sprache = 'ru' | 'de';

export interface Texte {
  spiele: { [typ in Spieltyp]: { titel: string; beschreibung: string } };
  spielBeginnen: string;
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
    spielBeginnen: 'Начать игру',
    werSpielt: 'Кто будет играть?',
    deinName: 'Твое имя',
    deinAlter: 'Твой возраст',
    nameFehlt: 'Имя вводить нужно обязательно',
    alterFehlt: 'Возраст вводить нужно обязательно',
    bereit: 'Я готов',
    nochmal: 'Старт',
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
    spielBeginnen: 'Spiel beginnen',
    werSpielt: 'Wer spielt?',
    deinName: 'Dein Name',
    deinAlter: 'Dein Alter',
    nameFehlt: 'Bitte gib deinen Namen ein',
    alterFehlt: 'Bitte gib dein Alter ein',
    bereit: 'Ich bin bereit',
    nochmal: 'Start',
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
  },
};
