import { useRef, useState, type FC, type KeyboardEventHandler } from 'react';
import './Console.css';

interface ConsoleLine {
  value: string;
  isUserInput: boolean;
}

export const Console: FC = () => {
  const [log, setLog] = useState<ConsoleLine[]>([]);
  const input = useRef<HTMLInputElement | null>(null);

  const addLine = (line: string, isUser: boolean) => {
    const oldLog = log.splice(0);
    setLog([...oldLog, { value: line, isUserInput: isUser }]);
    console.log('line added: ' + line);
    if (input.current && isUser) input.current.value = '';
  };

  const handlePress: KeyboardEventHandler<HTMLInputElement> = (ev) => {
    console.log(ev.key);
    switch (ev.key) {
      case 'Enter':
        addLine(ev.currentTarget.value, true);
        break;
      case 'Up':
    }
  };

  if (input.current) {
    input.current.scrollTo();
  }

  return (
    <div className="console console-font">
      <pre className="user-input">helloe</pre>
      {log.map((line, index) => (
        <pre
          key={'line' + index}
          className={
            line.isUserInput ? 'console-font user-input' : 'console-font'
          }
        >
          {line.value}
        </pre>
      ))}
      <div className="user-input">
        <input
          className="console-input console-font user-input"
          ref={input}
          onKeyUp={handlePress}
        />
      </div>
    </div>
  );
};
