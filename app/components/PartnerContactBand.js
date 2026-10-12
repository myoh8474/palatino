export default function PartnerContactBand({ orgName, desc, contact, email, phone }) {
  return (
    <section>
      <div className="wrap">
        <div className="partner-contact-box">
        <div className="partner-contact-split">
          <div>
            <div className="partner-contact-org">{orgName}</div>
            <p className="partner-contact-desc">{desc}</p>
          </div>
          <div className="partner-contact-right">
            <div className="partner-contact-info">
              <div className="partner-contact-info-row">
                <span className="partner-contact-info-label">담당</span>
                <span className="partner-contact-info-value">{contact}</span>
              </div>
              <div className="partner-contact-info-row">
                <span className="partner-contact-info-label">Email</span>
                <span className="partner-contact-info-value">{email}</span>
              </div>
              <div className="partner-contact-info-row">
                <span className="partner-contact-info-label">Tel</span>
                <span className="partner-contact-info-value">{phone}</span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
