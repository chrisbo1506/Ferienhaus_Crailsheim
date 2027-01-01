import React from 'react';

/** Zerlegt einen Text in einzeln bewegliche Wörter. Vorleseprogramme bekommen den Text am Stück. */
const Words: React.FC<{ text: string }> = ({ text }) => (
  <React.Fragment key={text}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {(text.match(/[^\s-]+-?|\s+/g) ?? []).map((part, i) =>
        /^\s/.test(part) ? (
          ' '
        ) : (
          <span key={i} className="word">
            <span>{part}</span>
          </span>
        ),
      )}
    </span>
  </React.Fragment>
);

export const Title: React.FC<{ text: string; as?: 'h2' | 'h3'; className?: string }> = ({
  text,
  as: Tag = 'h2',
  className,
}) => (
  <Tag key={text} data-title="" className={className}>
    <Words text={text} />
  </Tag>
);

export default Words;
