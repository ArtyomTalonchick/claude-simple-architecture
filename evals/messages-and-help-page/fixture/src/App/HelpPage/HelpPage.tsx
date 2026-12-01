export const HelpPage = () => (
  <article>
    <header>
      <h1>Help</h1>
      <p>How to read your messages.</p>
    </header>
    <section>
      <h2>Folders</h2>
      <ul>
        <li>The inbox holds new messages.</li>
        <li>The archive holds the messages you have read.</li>
      </ul>
    </section>
    <section>
      <h2>Reading</h2>
      <ol>
        <li>Open a folder.</li>
        <li>Pick a message in the list.</li>
        <li>Read it to the end.</li>
      </ol>
    </section>
    <section>
      <h2>Signs</h2>
      <dl>
        <dt>New messages</dt>
        <dd>At least one message is not read yet.</dd>
        <dt>No new messages</dt>
        <dd>Every message is read.</dd>
      </dl>
    </section>
    <section>
      <h2>Limits</h2>
      <p>A folder shows up to one hundred messages.</p>
    </section>
    <footer>
      <p>Version 1.0</p>
      <p>Write to the support team with any question.</p>
    </footer>
  </article>
);
