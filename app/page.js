'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function Page() {
  const [answered, setAnswered] = useState(false);
  const heading = useRef(null);

  useEffect(() => {
    if (answered) heading.current.focus();
  }, [answered]);

  function accept() {
    setAnswered(true);
  }

  return (
    <main>
      <section className={answered ? 'invitation answered' : 'invitation'} aria-labelledby="message">
        <div className="border" aria-hidden="true">
          <i className="corner" />
          <i className="corner" />
          <i className="corner" />
          <i className="corner" />
        </div>

        <p className="theme">Diários de uma Apotecária</p>

        <div className="illustration">
          <Image
            className="apothecary"
            src="/assets/apotecaria.png"
            alt="Apotecária em pixel art segurando uma xícara de chá"
            width={1254}
            height={1254}
            unoptimized
          />
          {answered && (
            <div className="celebration" aria-hidden="true">
              <i className="heart" style={{ '--left': '13%', '--top': '48%', '--drift': '-16px' }} />
              <i className="heart" style={{ '--left': '23%', '--top': '24%', '--drift': '-24px', '--delay': '.1s', '--size': '11px' }} />
              <i className="heart" style={{ '--left': '74%', '--top': '38%', '--drift': '26px', '--delay': '.16s', '--color': '#c27168' }} />
              <i className="heart" style={{ '--left': '86%', '--top': '55%', '--drift': '17px', '--delay': '.06s', '--size': '12px' }} />
              <i className="heart" style={{ '--left': '64%', '--top': '13%', '--drift': '10px', '--delay': '.24s', '--size': '10px', '--color': '#b17a3f' }} />
            </div>
          )}
        </div>

        <div className="ornament" aria-hidden="true"><i className="heart" /></div>
        <div className="message">
          <h1 id="message" ref={heading} tabIndex={-1}>
            {answered ? 'Ok, te aguardo' : 'Fica comigo hoje?'}
          </h1>
        </div>

        {!answered && (
          <div className="actions">
            <button type="button" onClick={accept}>Sim</button>
            <button type="button" onClick={accept}>Claro</button>
          </div>
        )}
      </section>
    </main>
  );
}
