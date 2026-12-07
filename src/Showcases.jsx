import { useEffect, useState } from "react";

function ProjectPage({ title, intro, children }) {
  useEffect(() => {
    const previous = document.title;
    document.title = title + " — Nirvik Tamrakar";
    return () => { document.title = previous; };
  }, [title]);

  return (
    <main className="study">
      <a className="study-back" href="/projects">← All projects</a>
      <h1>{title}</h1>
      <p className="study-intro">{intro}</p>
      {children}
    </main>
  );
}

function Screenshot({ name, alt, children }) {
  return (
    <figure className="study-shot">
      <a href={"/showcase/" + name + ".jpg"} aria-label={"View full-size screenshot: " + alt}>
        <img src={"/showcase/" + name + ".jpg"} alt={alt} loading="lazy" />
      </a>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function DonationStudy() {
  return (
    <ProjectPage title="Kapada Sahayog" intro="A Django application that helps a cloth bank coordinate pickups of donated clothing.">
      <section>
        <h2>From an offer to a pickup request</h2>
        <p>For this academic project I built the donor form, database models and admin interface. The form brings together details a coordinator needs to plan a collection, including the clothing condition, pickup address and preferred date.</p>
        <Screenshot name="landing" alt="Kapada Sahayog homepage inviting visitors to donate clothing">The public homepage gives donors an entry point to the pickup workflow.</Screenshot>
        <Screenshot name="intake" alt="Donation guidelines alongside the pickup request form">Donors can read the donation guidelines while they fill out the request.</Screenshot>
      </section>
      <section>
        <h2>What the coordinator sees</h2>
        <p>Staff can search donor records by name, phone or address. I stored photos in a separate Django model linked to each donor so a request can include several images. The admin displays their previews together and offers a map link when coordinates are available.</p>
        <Screenshot name="admin" alt="ClothBank administration dashboard showing donor records and donor photos">The admin dashboard provides access to donors, photos and contact messages.</Screenshot>
      </section>
      <section>
        <h2>What I’d improve next</h2>
        <p>I’d give coordinators a single queue grouped by pickup date and status. They could see which collections still need attention before opening individual donor records.</p>
      </section>
    </ProjectPage>
  );
}

export function CommerceStudy() {
  return (
    <ProjectPage title="E-commerce operations" intro="My work as a back office administrator at Mahaguthi Craft with Conscience in Kathmandu.">
      <section><h2>Maintaining the catalogue</h2>
        <p>I manage product information and website content for the handicraft store using WordPress and WooCommerce. A product listing is one concrete part of the work: I maintain the information that shoppers read when deciding what to buy.</p>
      </section>
      <section><h2>Connecting the store and its audience</h2>
        <p>My role also covers search engine optimization, social media management and digital marketing. Alongside this work, I’ve been exploring how an operations dashboard can show which orders still need attention.</p>
        <a className="text-link" href="/projects/order-readiness">Explore the order readiness dashboard →</a>
      </section>
    </ProjectPage>
  );
}

// Quantities from the business operations project's five demonstration orders.
const orders = [
  { id: "0001", priority: "Urgent", ordered: 100, ready: 80 },
  { id: "0002", priority: "High", ordered: 50, ready: 20 },
  { id: "0003", priority: "Normal", ordered: 50, ready: 50 },
  { id: "0004", priority: "Urgent", ordered: 80, ready: 25 },
  { id: "0005", priority: "Normal", ordered: 120, ready: 40 },
];

export function ReadinessDashboard() {
  const [priority, setPriority] = useState("All");
  const visible = priority === "All" ? orders : orders.filter(order => order.priority === priority);
  const ordered = visible.reduce((sum, order) => sum + order.ordered, 0);
  const ready = visible.reduce((sum, order) => sum + order.ready, 0);
  const outstanding = order => order.ordered - order.ready;
  const largest = visible.reduce((a, b) => outstanding(a) >= outstanding(b) ? a : b);

  return (
    <ProjectPage title="Order readiness" intro="Which orders still need production time? Explore five sample orders from my business operations dashboard.">
      <section className="readiness">
        <div className="chart-head">
          <h2>Units ready by order</h2>
          <label>Order priority <select value={priority} onChange={event => setPriority(event.target.value)}>
            {["All", "Urgent", "High", "Normal"].map(option => <option key={option}>{option}</option>)}
          </select></label>
        </div>
        <p>Each bar shows the share of requested units ready for that order.</p>
        <ul className="order-bars">
          {visible.map(order => (
            <li key={order.id}>
              <div><strong>Order {order.id}</strong><span>{order.ready} of {order.ordered} units</span></div>
              <div className="order-track" aria-hidden="true"><i style={{ width: (100 * order.ready / order.ordered) + "%" }} /></div>
            </li>
          ))}
        </ul>
        <p className="chart-insight" aria-live="polite"><strong>{ready} of {ordered} units ready ({Math.round(100 * ready / ordered)}%).</strong> Order {largest.id} has the largest remaining quantity, with {outstanding(largest)} units outstanding.</p>
      </section>
    </ProjectPage>
  );
}
