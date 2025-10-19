import { useRef, useState } from 'react';
import './App.css';

import db from './db.json';
import { Console } from './Console/Console';

enum Allegiances {
  HERO = 'Hero',
  VILLAIN = 'Villain',
  NEUTRAL = 'Neutral',
}

interface PoI {
  name?: string;
  alias?: string;
  allegiance: string;
  threatClass: string;
  organization: string;
  appearance: string;
  personality: string;
  powers: string;
  achievements: string;
  quote?: string;
  notes?: string;
  background?: string;
}

function App() {
  return <Console />;
  const [value, setValue] = useState(
    `Hello! Welcome to the Spyderweb! Currently we have [${db.length}] People of Interest (PoI) in our database. What is your query?` +
      `${
        Math.random() * 100 < 5
          ? `\nWARNING: Found ${Math.round(Math.random() * 19000 + 1000)} rule 34 posts of ALLyss, recomended purging.`
          : ''
      }\n> `,
  );

  const ref = useRef<HTMLTextAreaElement | null>(null);

  const moveCursorToEnd = () => {
    if (ref) ref.current?.focus();
  };

  moveCursorToEnd();

  const parseName = (poi: PoI) => {
    if (poi.name && poi.alias) return `${poi.alias} (${poi.name})`;
    return (poi.name ? poi.name : poi.alias) || '';
  };

  const handleCommand = (command: string) => {
    if (command.length === 2) {
      setValue(value + '\n> ');
      return;
    }
    const commandName = command.slice(2).split(' ')[0].toLowerCase();
    const commandArg = command.slice(3 + commandName.length);

    let poi;
    switch (commandName) {
      case 'info':
        poi = db.find((p): boolean => {
          if (p.name && p.name.toLowerCase() === commandArg.toLowerCase())
            return true;
          if (p.alias && p.alias.toLowerCase() === commandArg.toLowerCase())
            return true;
          return false;
        });
        if (poi)
          setValue(
            value +
              `\n\nName: ${poi.name || 'Unknown'}` +
              `\nAlias: ${poi.alias || 'N/A'}` +
              `\nAllegiance: ${poi.allegiance}` +
              `\nThreat Class: ${poi.threatClass}` +
              `\nOrganization: ${poi.organization}` +
              (poi.quote ? `\nQuote: "${poi.quote}"` : '') +
              `\n\nAppearance: ${poi.appearance}` +
              `\n\nPersonality: ${poi.personality}` +
              `\n\nPowers: ${poi.powers}` +
              `\n\nAchievements: ${poi.achievements}` +
              (poi.background ? `\n\nBackground: ${poi.background}` : '') +
              (poi.notes ? `\n\nAdditional Notes: ${poi.notes}` : '') +
              '\n\n> ',
          );
        else
          setValue(
            value + '\n\n' + commandArg + ' not found on the database.\n\n> ',
          );
        break;
      case 'list':
        setValue(
          value +
            db
              .filter((poi) => poi.allegiance.includes(Allegiances.HERO))
              .sort((a, b) => (parseName(a) > parseName(b) ? 1 : -1))
              .reduce<string>(
                (ret, poi) => `${ret} |${parseName(poi)}\n`,
                '\n\nHeroes\n',
              ) +
            db
              .filter((poi) => poi.allegiance.includes(Allegiances.VILLAIN))
              .sort((a, b) => (parseName(a) > parseName(b) ? 1 : -1))
              .reduce<string>(
                (ret, poi) => `${ret} |${parseName(poi)}\n`,
                '\nVillains\n',
              ) +
            db
              .filter(
                (poi) =>
                  !poi.allegiance.includes(Allegiances.HERO) &&
                  !poi.allegiance.includes(Allegiances.VILLAIN),
              )
              .sort((a, b) => (parseName(a) > parseName(b) ? 1 : -1))
              .reduce<string>(
                (ret, poi) => `${ret} |${parseName(poi)}\n`,
                '\nOthers\n',
              ) +
            '\n> ',
        );
        break;
      case 'help':
        setValue(
          value +
            '\n\nclear - Cleans the terminal.\ninfo [PoI name] - Prints info of the PoI.\nlist - Shows a list of the PoI in the database\n\n> ',
        );
        break;
      case 'clear':
        setValue('> ');
        break;
      default:
        setValue(
          value + "\nError! Command not recognized, please type 'help'.\n> ",
        );
    }
  };

  const handleChangeCapture = (
    ev: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    moveCursorToEnd();
    const newChar = ev.key;
    console.log(newChar);
    switch (newChar) {
      //if enter was pressed
      case 'Enter':
        handleCommand(value.split('\n').pop() || '');
        break;
      case 'Backspace':
        if (ev.currentTarget.value.endsWith('\n> ')) break;
        else setValue(value.slice(0, -1));
        break;
      case ' ':
        if (!value.endsWith('\n> ')) setValue(value + ' ');
        break;
      //writes whatever
      default:
        if (newChar.length === 1) setValue(value + newChar);
        else ev.stopPropagation();
    }
  };

  return (
    <div className="container">
      <div className="getcaught">{'G E T   C A U G H T   I N   T H E'}</div>
      <div className="spyderwebtitle">
        {' _____________   _______ ___________ _    _ ___________ '} <br />
        {'/  ___| ___ \\ \\ / /  _  \\  ___| ___ \\ |  | |  ___| ___ \\'} <br />
        {'\\ `--.| |_/ /\\ V /| | | | |__ | |_/ / |  | | |__ | |_/ /'} <br />
        {' `--. \\  __/  \\ / | | | |  __||    /| |/\\| |  __|| ___ \\'} <br />
        {'/\\__/ / |     | | | |/ /| |___| |\\ \\\\  /\\  / |___| |_/ /'} <br />
        {'\\____/\\_|     \\_/ |___/ \\____/\\_| \\_|\\/  \\/\\____/\\____/ '}
        <br />
      </div>
      <textarea
        ref={ref}
        autoFocus
        spellCheck={false}
        className="console crt"
        value={value}
        onKeyDown={handleChangeCapture}
        onClick={moveCursorToEnd}
      ></textarea>
    </div>
  );
}

export default App;
