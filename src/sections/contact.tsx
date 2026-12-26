import { site } from "@/data/site";
import { Eyebrow, SocialLinks } from "@/components/ui";
import ContactForm from "@/components/contact-form";

export default function Contact() {
  return <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="container"><div className="contact-head reveal"><Eyebrow index="07">START A CONVERSATION</Eyebrow><h2 id="contact-title">Have an idea?<br /><em>Let’s make it real.</em></h2><a className="contact-email" href={`mailto:${site.email}`}>{site.email}<span aria-hidden="true">↗</span></a></div><div className="contact-grid"><div className="contact-note reveal"><p>From a focused business site to a complex product, I’d like to hear what you have in mind.</p><SocialLinks /></div><div className="reveal"><ContactForm /></div></div></div></section>;
}
