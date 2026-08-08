import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <header className="header container flex justify-between items-center">
        <a href="#welcome" className="btn-secondary">يلا نبدأ !</a>
        <ul className="nav-links">
          <li><a href="#services">الخدمات</a></li>
          <li><a href="#stats">المشاريع</a></li>
          <li><a href="#about">من نحن</a></li>
        </ul>
        <div className="logo-text">Alaa owuimer</div>
      </header>

      {/* Hero Section */}
      <section className="hero-section container">
        <div className="flex justify-center">
          <img src="/0.png" alt="Alaa Logo" style={{ maxHeight: '180px', width: 'auto', marginBottom: '20px' }} />
        </div>
        <div className="hero-divider">The only limit is imagination</div>

         <section id="services" className="container">
        <div className="cards-grid">
          <div className="service-card">
            <h3>رسالتنا</h3>
            <p>نؤمن بأن كل مشروع يحمل قصة مختلفة وأن التصميم الناجح يبدأ بالاستماع الجيد لمتطلبات العميل ثم تحويل أفكاره إلى واقع ملموس يحقق له الراحة النفسية وجودة الحياة.</p>
          </div>
          <div className="service-card">
            <h3>خدماتنا</h3>
            <p>نقدم لك خدمات متكاملة:</p>
            <p>التصميم المعماري - التصميم الداخلي - تصميم الحدائق - التخطيط العمراني. الإشراف الهندسي وإدارة المشاريع. أعمال التشطيبات والديكور.</p>
          </div>
          <div className="service-card">
            <h3>دور المهندس في رحلتك</h3>
            <p>مؤسسة استشارات التصميم والتخطيط - نوضح أفضل الحلول التصميمية المناسبة لمتطلباتك. نحرص على تقديم أفضل الخيارات والتوصيات. الإشراف على كافة مراحل المشروع لضمان الجودة.</p>
          </div>
        </div>
      </section>
      </section>

      {/* Services Cards */}
     

      {/* Statistics */}
      <section id="stats" className="stats-section container">
        <div className="stats-grid">
          <div className="stat-item">
            <h2>20+</h2>
            <p>مشروع مكتمل</p>
          </div>
          <div className="stat-item">
            <h2>10+</h2>
            <p>نطاق جغرافي</p>
          </div>
          <div className="stat-item">
            <h2>50+</h2>
            <p>فريق عمل</p>
          </div>
          <div className="stat-item">
            <h2>15+</h2>
            <p>مهارة متخصصة</p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="about" className="container">
        <div className="vision-section">
          <div className="vision-grid">
            <div className="vision-content">
              <h3>لنبدأ بمقاربة تصنع الفرق</h3>
              <h2>قبل أن نبدأ التصميم، نرغب في التعرف عليك أكثر وعلى رؤيتك لمشروعك.</h2>
              <p>هذا الاستبيان صمم لمساعدتنا على فهم احتياجاتك وتطلعاتك بدقة، لنتمكن من تقديم تصميم هندسي معماري وتصميم داخلي يعكس شخصيتك ويحقق أعلى مستويات الجمال والوظيفة والاستدامة. لا توجد إجابات صحيحة أو خاطئة، نحتاج فقط إلى معرفة أفكارك، تفضيلاتك، وأولوياتك لتحويلها إلى تصميم استثنائي يفوق توقعاتك. سيتم التعامل مع جميع المعلومات بسرية تامة، وتستخدم فقط لغرض تصميم مشروعك.</p>
              <p>شكراً لك على وقتك وثقتك بنا.</p>
              <p>نتطلع لتحويل رؤيتك إلى واقع مميز.</p>
            </div>
            <div className="vision-image">
              <img src="/685e989c-edef-49fe-b21a-65f5b2520b0e(1).png" alt="Vision Image" style={{  }} />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section id="welcome" className="container">
        <div className="welcome-section">
          <h2>مـــرحـــبًـــا بـــك</h2>
          <div className="welcome-text">
            <p>صمم هذا الاستبيان ليكون الخطوة الأولى نحو فهم رؤيتك واحتياجاتك بدقة، حيث يساعدنا على التعرف على تفاصيل مشروعك، أسلوبك المفضل، ومتطلباتك الوظيفية والجمالية. لنتمكن من تقديم تصميم يعكس شخصيتك ويحقق أعلى مستويات الجودة والكفاءة.</p>
            <p>كل إجابة تقدمها تمثل جزءاً مهماً من رحلة التصميم، وتساعد فريقنا على اتخاذ قرارات مدروسة تتناسب مع احتياجاتك وتطلعاتك المستقبلية.</p>
            <br />
            <p className="font-bold">الرجاء ملئ الاستبيان لمساعدتنا لنفهم فكرتك التصميمية</p>
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdbOMg2OXlc-h15Bd5ePEc6i0HYPiORmp9RVIvnJIGVOBZfbw/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-large-survey"
          >
            اضغط هنا
          </a>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer container">
        <div className="footer-content">
          <div className="footer-text">
            <h1 className="footer-title">ابـــــــدأ<br/>مــــعــــنــــا</h1>
            <p className="footer-description">لا يقتصر التصميم على المظهر الجميل فحسب، بل هو عملية متكاملة تجمع بين الإبداع، الوظيفة، والهندسة، والتخطيط الذكي، لصناعة بيئات مريحة وآمنة وعملية. فالتصميم المعماري يهتم بتخطيط المبنى وتوزيع الفراغات والواجهات والهوية المعمارية، بينما يركز التصميم الداخلي على خلق مساحات داخلية متناسقة تحقق الراحة والجمال، وتلبي احتياجات مستخدميها بأسلوب يعكس شخصيتهم وأسلوب حياتهم.</p>
          </div>
          <div className="footer-image">
            <img src="/Untitled-1.png33.png" alt="House Drawing" style={{ }} />
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-links-group right">
            <span className="font-bold">وسائل التواصل</span>
            <a href="https://wa.me/966546687670" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp</a>
            <a href="https://www.instagram.com/p/DYL3gndjHnM/?igsh=MXV5d2JsZWR0c2xpNg==" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
            <a href="#" className="footer-link">Facebook</a>
          </div>
          <div className="footer-links-group center">
            <span className="font-bold">موقعنا</span>
            <span>المملكة العربية السعودية</span>
            <span>جدة</span>
            <br/>
            <span className="text-muted" style={{ fontSize: '0.8rem' }}>جميع الحقوق محفوظة</span>
          </div>
          <div className="footer-links-group left">
            <span className="font-bold">السياسات</span>
            <span>Prices and Payments</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
