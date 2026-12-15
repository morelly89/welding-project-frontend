import "./ContactTipsPage.css";

function ContactTipsPage() {
  return (
    <article className="contact-tips">
      <div className="contact-tips__header">
        <span className="contact-tips__category">
          Equipment &amp; Consumables
        </span>

        <h1 className="contact-tips__title">
          MIG Contact Tips: Don't Let Welding Folklore Fool You
        </h1>

        <p className="contact-tips__author">By Abdullah Morelly</p>
      </div>

      <section className="contact-tips__section">
        <p>
          Being the new guy can be fun in the right environment, but finding
          that environment can be a hit-or-miss situation.
        </p>

        <p>
          Throughout our careers, many of us have encountered that one seasoned
          welder who looks down on the younger generation. You know the type —
          the guy who treats replacing a contact tip as if you're spending his
          retirement money!
        </p>

        <p>
          I once had a supervisor who, on my second day on the job, gave me a
          lecture when I asked him for a new contact tip.
        </p>

        <blockquote className="contact-tips__quote">
          "You and your generation! Always wanting new tips. When I was twenty,
          my boss would yell at me if I asked for another tip after only a few
          days. We changed our tips once a month!"
        </blockquote>

        <p>
          Interestingly enough, I later saw that same supervisor handing his
          favorite fabricator a bunch of contact tips. That certainly made me
          curious!
        </p>

        <p>
          So, rather than blindly accepting his advice, I decided to do my own
          research.
        </p>
      </section>

      <section className="contact-tips__section">
        <h2>How Long Should a Contact Tip Last?</h2>

        <p>
          There is no universal lifespan for a MIG contact tip. Its longevity
          depends on several factors, including:
        </p>

        <ul>
          <li>Arc-on time</li>
          <li>Welding amperage</li>
          <li>Wire feed speed</li>
          <li>Contact tip material</li>
          <li>Electrode type</li>
          <li>Operating temperature</li>
        </ul>

        <p>
          Under demanding production conditions, a standard copper contact tip
          may need to be replaced after a single shift.
        </p>

        <p>
          <strong>
            Remember, a contact tip is a consumable, not a family heirloom.
          </strong>
        </p>
      </section>

      <section className="contact-tips__section">
        <h2>How Does a Contact Tip Work?</h2>

        <p>
          The primary function of a contact tip is to transfer electrical
          current from the welding gun to the continuously fed wire electrode
          while guiding the wire toward the weld joint.
        </p>

        <p>
          When a contact tip becomes worn, its internal bore can gradually
          enlarge or develop an oval shape, a condition commonly known as
          keyholing.
        </p>

        <p>
          This can result in inconsistent electrical contact between the wire
          and the tip, potentially causing arc instability, excessive spatter,
          erratic wire positioning, and burnbacks.
        </p>

        <p>
          You may even experience that unpleasant popping sound that some of us
          affectionately call "popcorn."
        </p>
      </section>

      <section className="contact-tips__section">
        <h2>Choosing the Correct Contact Tip</h2>

        <p>
          For most conventional steel MIG welding applications, the nominal
          contact tip size should correspond to the wire diameter.
        </p>

        <ul>
          <li>.035-inch wire — .035-inch contact tip</li>
          <li>.045-inch wire — .045-inch contact tip</li>
          <li>.052-inch wire — .052-inch contact tip</li>
        </ul>

        <p>
          An oversized contact tip can compromise electrical contact, whereas an
          undersized contact tip can restrict wire feeding and cause burnbacks.
        </p>

        <p>
          Certain applications, such as aluminum MIG welding, may require
          specially sized contact tips to accommodate thermal expansion. Always
          follow the manufacturer's recommendations.
        </p>
      </section>

      <section className="contact-tips__section">
        <h2>Knowledge Over Tradition</h2>

        <p>
          The purpose of this article is not to discredit experienced welders.
          Many of them possess invaluable knowledge. However, experience should
          not discourage curiosity, independent thinking, or scientific
          investigation.
        </p>

        <p>
          Understanding why something works is far more valuable than simply
          being told how it has always been done.
        </p>

        <p>
          Replacing a worn contact tip is not a sign of incompetence. It is part
          of properly maintaining your welding equipment.
        </p>

        <p>
          Now you know something relatively simple, but it might save you hours
          of frustration throughout your welding career.
        </p>

        <p className="contact-tips__signature">
          Keep on grinding, my argon brothers. Peace!
        </p>
      </section>

      <section className="contact-tips__references">
        <h2>References</h2>

        <ul>
          <li>
            <a
              href="https://blog.binzel-abicor.com/usa/understanding-contact-tips"
              target="_blank"
              rel="noopener noreferrer"
            >
              ABICOR BINZEL — Understanding Contact Tips
            </a>
          </li>

          <li>
            <a
              href="https://www.aws.org/magazines-and-media/welding-digest/2024/october/wd-oct-24-understanding-the-ins-and-outs-of-gmaw-consumables/"
              target="_blank"
              rel="noopener noreferrer"
            >
              American Welding Society — Understanding GMAW Consumables
            </a>
          </li>

          <li>
            <a
              href="https://www.millerwelds.com/en-us/resources/knowledge-hub/mig-welding/equipment-selection-and-maintenance/how-to-choose-mig-welding-consumables-to-optimize-productivity"
              target="_blank"
              rel="noopener noreferrer"
            >
              Miller — How to Choose MIG Welding Consumables to Optimize
              Productivity
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}

export default ContactTipsPage;
