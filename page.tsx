import { site } from "@/lib/site.config";
import { SceneProvider } from "@/components/scene-context";
import Experience from "@/components/Experience";
import Logo from "@/components/Logo";
import DentalExplorer from "@/components/DentalExplorer";
import JawExplorer from "@/components/JawExplorer";
import ServicesSection from "@/components/ServicesSection";
import RequestForm from "@/components/RequestForm";

const nav = [["explore", "استكشف"], ["services", "الخدمات"], ["journey", "رحلتك"], ["doctor", "الطبيب"], ["faq", "أسئلة"], ["request", "احجز"]];
export default function Page() {
  const { doctor: d, clinic: c, faq, why } = site;
  const contact = [c.address && <p key="a">{c.address}</p>, c.hours && <p key="h">{c.hours}</p>,
    c.phone && <a key="p" className="btn" href={`tel:${c.phone}`}>اتصل بنا</a>,
    c.whatsapp && <a key="w" className="btn pri" href={`https://wa.me/${c.whatsapp}`}>واتساب</a>,
    c.mapUrl && <a key="m" className="btn" href={c.mapUrl}>الموقع على الخريطة</a>].filter(Boolean);
  return (
    <SceneProvider>
      <Experience />
      <header>
        <Logo />
        <nav aria-label="التنقل الرئيسي">{nav.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
        <a className="btn pri" href="#request" data-kind="visit" style={{ minHeight: 42, padding: "0 18px" }}>احجز</a>
      </header>
      <main>
        <section id="hero" data-scene="tooth">
          <p className="eyebrow">عيادة أسنان</p>
          <h1>ابتسامتك ليست مجرد مظهر…<br />إنها بداية ثقة جديدة.</h1>
          <p className="lead">رعاية أسنان تجمع بين الدقة الطبية والاهتمام الحقيقي بتفاصيل ابتسامتك.</p>
          <p className="name" style={{ fontSize: "1.6rem", fontWeight: 700 }}>{d.short}</p>
          <div className="row" style={{ marginTop: 18 }}>
            <a className="btn pri" href="#request" data-kind="visit">احجز موعدك الآن</a>
            <a className="btn" href="#request" data-kind="consult">اطلب استشارة طبية</a>
          </div>
          <a className="cue" href="#explore"><i /> ادخل إلى عالم السن</a>
        </section>
        <section id="explore" data-scene="tooth"><DentalExplorer /></section>
        <section id="jaw" data-scene="jaw"><JawExplorer /></section>
        <section id="services" data-scene="jaw"><ServicesSection /></section>
        <section id="journey" data-scene="none">
          <p className="eyebrow">رحلتك العلاجية</p><h2>خطوات واضحة من أول سؤال</h2>
          <ol className="steps">{["الاستفسار", "الاستشارة", "الفحص", "الخطة العلاجية", "المتابعة"].map((s) => <li key={s}>{s}</li>)}</ol>
        </section>
        <section id="doctor" data-scene="none" className="light">
          <p className="eyebrow">الطبيب</p><h2>{d.name}</h2>
          {d.photo && /* eslint-disable-next-line @next/next/no-img-element */ <img src={d.photo} alt={`صورة ${d.short}`} style={{ maxWidth: 220, borderRadius: 18, marginBottom: 12 }} />}
          {d.bio ? <p>{d.bio}</p> : <p className="note">سيضيف الطبيب هنا نبذة عن خبرته ومؤهلاته.</p>}
          {d.credentials.length > 0 && <ul>{d.credentials.map((x) => <li key={x}>{x}</li>)}</ul>}
          {why.length > 0 && <div style={{ marginTop: 28 }}><h3>لماذا تختارنا؟</h3><div className="grid">{why.map((w) => <div className="panel" key={w.title}><b>{w.title}</b><p>{w.text}</p></div>)}</div></div>}
        </section>
        <section id="faq" data-scene="none"><p className="eyebrow">أسئلة شائعة</p><h2>إجابات مختصرة</h2>
          {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
        <section id="request" data-scene="none" className="light">
          <p className="eyebrow">استشارة أو حجز</p><h2>أرسل طلبك</h2>
          <p className="note" style={{ marginBottom: 14 }}>إرسال الطلب لا يعني تأكيد الموعد. لا تكتب هنا حالات طارئة؛ في الطوارئ تواصل مباشرة مع العيادة أو الجهات الطبية.</p>
          <RequestForm />
        </section>
        <section id="contact" data-scene="none" style={{ minHeight: "auto" }}><p className="eyebrow">التواصل</p><h2>بيانات العيادة</h2>
          {contact.length ? <div className="row">{contact}</div> : <p className="note">ستُضاف بيانات التواصل من العيادة قريباً.</p>}</section>
      </main>
      <footer><p>© {new Date().getFullYear()} {d.name} — جميع الحقوق محفوظة</p><p className="note">المحتوى تعليمي ولا يغني عن استشارة الطبيب.</p></footer>
    </SceneProvider>
  );
}
