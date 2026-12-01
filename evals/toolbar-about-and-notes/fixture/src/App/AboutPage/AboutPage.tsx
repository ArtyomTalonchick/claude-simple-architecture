export const AboutPage = () => (
  <article>
    <header>
      <h1>About</h1>
      <p>A small notebook that runs in the browser.</p>
    </header>
    <section>
      <h2>What it does</h2>
      <ul>
        <li>Keeps short notes.</li>
        <li>Formats a note with the toolbar.</li>
        <li>Hides a long note behind a spoiler.</li>
      </ul>
    </section>
    <section>
      <h2>How to start</h2>
      <ol>
        <li>Write a note in the field.</li>
        <li>Press Save.</li>
        <li>Find the note in the list.</li>
      </ol>
    </section>
    <section>
      <h2>Keyboard</h2>
      <dl>
        <dt>Enter</dt>
        <dd>Saves the note.</dd>
        <dt>Escape</dt>
        <dd>Clears the field.</dd>
        <dt>Tab</dt>
        <dd>Moves to the next button.</dd>
      </dl>
    </section>
    <section>
      <h2>Limits</h2>
      <p>A note holds up to two hundred characters.</p>
      <p>The notebook keeps up to one hundred notes.</p>
    </section>
    <footer>
      <p>Version 1.0</p>
      <p>Made as an example.</p>
    </footer>
  </article>
);
