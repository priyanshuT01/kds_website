import logo from "./logo.png";
import logos from "./logos-whatsapp.jpg";
import backgrnd from "./Background.jpg";
import chtg from "./img1.jpg";
import chat from "./img2.jpg";
import "./App.css";

function App() {
  return (
    <div className="overall">
      <Navbar />
      <Submit />
      <ChartSection />
      <AnotherOne />
    </div>
  );
}

function Navbar() {
  return (
    <div className="navbar">
      <img className="image" src={logo} alt="logo" />
      <ul className="navlist">
        <li className="abt">ABOUT US</li>
        <li className="srv">SERVICES</li>
        <li className="prt">OUR PORTFOLIO</li>
        <li className="tst">TESTIMONIALS</li>
        <li className="cnt">CONTACT US</li>
        <li>
          <button className="btn">CALL NOW: 1234567890</button>
        </li>
      </ul>
    </div>
  );
}

function Submit() {
  return (
    <section className="submitpart">
      <div className="leftside">
        <h1>
          We Build <span className="highlight">Premium Websites</span>
          <br />
          Starting From $199
        </h1>

        <ul className="features">
          <li>✅Bring the world to your websites</li>
          <li>✅Responsive and user-Centric Websites</li>
          <li>✅Reach and grow your audience</li>
          <li>✅Complete 100% ownership</li>
        </ul>
        <div className="contact-buttons">
          <button className="phone-btn">📞 1768322899</button>
          <button className="whatsapp-btn">
            <img className="imageone" src={logos} alt="Whatsapp Logo" />
            64372819287
          </button>
        </div>
      </div>

      <div className="rightside">
        <div className="form-card">
          <h3>
            Looking for <b>E-Commerce</b>Development Services ?
          </h3>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email*" />

          <div className="phone">
            <select>
              <option>USA (+1)</option>
              <option>Ind +91</option>
            </select>
            <input type="text" placeholder="Mobile Number" />
          </div>
          <textarea placeholder="To help us understand better, enter a brief description about your project." />

          <button className="subbtn">Submit</button>
        </div>
      </div>
    </section>
  );
}

function ChartSection() {
  return (
    <div className="box">
      <div className="leftbox">
        <div className="txt">
          <b>Boost Sales</b>
          With Custom eCommerce <br />
          Website Development Services
        </div>
        <p>
          Established in 2017, kushel Digi Solutions has since then persistently
          grown its expertise and helped e-commerce businesses launch, revamp,
          migrate, and expand their digital presence. With a professional team
          of experts with diverse roles, knowledge, and skills, LN Webworks is
          the most suitable ecommerce website development company for projects
          of any scale. Work with the best e-commerce developers skillful in
          different technology stacks, <b>UI/UX</b> designers, business-savvy
          consultants, data engineers, and other IT experts. 
        </p>

        <button className="leftbtn">CONTACT US TODAY</button>
      </div>

      <div className="rightbox">
        <img className="first" src={chtg} alt="chart" />
        <img className="second" src={chat} alt="chart" />
      </div>
    </div>
  );
}

function AnotherOne() {
  return (
    <div className="dis">
      <div className="discont">
        Our <b>E-Commerce </b> Development Service
      </div>
      <p>
        Unlock a complete range of E-commerce website development services that
        will change the way people perceive your brand. We will give your brand
        competitive advantages with the best e-commerce development.
      </p>
    </div>
  );
}

export default App;
