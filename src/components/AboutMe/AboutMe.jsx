import profileImage from "../../assets/morelly-about-me.png";
import "./AboutMe.css";

function AboutMe() {
  return (
    <main className="about-me">
      <section className="about-me__intro">
        <img
          className="about-me__image"
          src={profileImage}
          alt="Abdullah Morelly wearing a welding helmet in his workshop"
        />

        <div className="about-me__intro-content">
          <h1 className="about-me__title">About Me</h1>

          <h2 className="about-me__subtitle">
            Welder. Fabricator. Lifelong Learner.
          </h2>

          <p className="about-me__paragraph">Hi there, people!</p>

          <p className="about-me__paragraph">
            I'm Abdullah, just a guy who devoured a large fry while he was
            searching for his why...
          </p>

          <p className="about-me__paragraph">
            No, that's not me! That's just my creative, silly side coming out.
          </p>

          <p className="about-me__paragraph">
            But seriously, I'm a guy who discovered welding and fabrication
            later in life. Somewhere in my late twenties, I realized that I
            needed to invest in something worthwhile—something that would bring
            me satisfaction, earn me respect, and give me a sense of
            professional accomplishment.
          </p>
        </div>
      </section>

      <section className="about-me__section">
        <h2 className="about-me__heading">How It All Started</h2>

        <p className="about-me__paragraph">
          I remember talking to my father one day when he said, "Son, why don't
          you try welding? You're energetic, and you're also an amateur boxer."
        </p>

        <p className="about-me__paragraph">
          When he said that, I started to give it some thought.
        </p>

        <p className="about-me__paragraph">
          About a week later, my friend Mary said, "Hey, Abdul, I think I found
          something that might interest you and match your personality."
        </p>

        <p className="about-me__paragraph">I asked, "What's that?"</p>

        <blockquote className="about-me__quote">"Welding!"</blockquote>

        <p className="about-me__paragraph">
          Naturally, I started thinking about it even more.
        </p>

        <p className="about-me__paragraph">
          Back then, I was attending community college to pursue my GED. One
          day, while I was in class, a quirky yet nice guy walked in and started
          advertising without even saying hello to the teacher. He just cut him
          off!
        </p>

        <blockquote className="about-me__quote">
          "ANYONE INTERESTED IN CNC MACHINING OR WELDING? IF SO, HERE ARE SOME
          FORMS. FILL THEM OUT AND GIVE THEM BACK TO ME!"
        </blockquote>

        <p className="about-me__paragraph">
          He finally acknowledged the teacher and explained that a bus would
          take interested students to a trade school for a short tour.
        </p>

        <p className="about-me__paragraph">
          When I saw what welding was and what I could do with it, I chose it
          over CNC machining and told them I wanted to become a welder.
        </p>
      </section>

      <section className="about-me__section">
        <h2 className="about-me__heading">My First Arc</h2>

        <p className="about-me__paragraph">
          On my first day of welding school, I struggled to strike an arc using
          a 7018 rod.
        </p>

        <p className="about-me__paragraph">
          I still remember my teacher saying, with his thick New England accent:
        </p>

        <blockquote className="about-me__quote">
          "Scrape it like a match on a boaaax!"
        </blockquote>

        <p className="about-me__paragraph">
          After a few tries, I managed to strike an arc. My first bead was
          actually pretty decent, and a week later, my teachers were telling me
          I was a natural!
        </p>

        <p className="about-me__paragraph">
          I finished school and landed my first job, which was incredibly
          challenging. I'll always remember that experience.
        </p>

        <p className="about-me__paragraph">
          Just as they say in jiu-jitsu and other martial arts, the white-belt
          stage is one of the most important parts of your journey.
        </p>

        <p className="about-me__paragraph">
          I was literally learning on the job. I quickly discovered that there
          was much more to welding than just running beads. There were jigs,
          press brakes, fabrication tools, saws, and so much more to learn!
        </p>
      </section>

      <section className="about-me__section">
        <h2 className="about-me__heading">Curiosity Became My Driving Force</h2>

        <p className="about-me__paragraph">
          My curiosity led me to explore different shops and working
          environments.
        </p>

        <p className="about-me__paragraph">
          Everyone told me I should be the super-loyal employee who stays with
          one company for at least ten years. But if I had done that, I wouldn't
          have gained the variety of experiences that have brought me to where I
          am today.
        </p>

        <p className="about-me__paragraph">
          I love tinkering and experimenting with metal, which is why job shops
          are where I feel most at home. There's always custom work, a different
          project, a new challenge, and room for growth and learning.
        </p>

        <p className="about-me__paragraph">
          Today, I work at a job shop and dedicate much of my time to developing
          my skills in this trade, alongside computer programming and boxing for
          fitness.
        </p>

        <p className="about-me__paragraph">
          Oh, and I also enjoy playing chess!
        </p>
      </section>

      <section className="about-me__section">
        <h2 className="about-me__heading">Why Morelly Welding?</h2>

        <p className="about-me__paragraph">
          I'm here to share what I've discovered, what I'm currently learning,
          and what I have yet to figure out.
        </p>

        <p className="about-me__paragraph">
          Whether I can help you improve your welding and fabrication skills,
          inspire you to experiment with new ideas, or simply connect with you
          as a fellow human being who enjoys the craft, I'm glad you're here.
        </p>

        <p className="about-me__paragraph">Thanks for reading!</p>

        <p className="about-me__signature">— Abdullah Morelly</p>
      </section>
    </main>
  );
}

export default AboutMe;
