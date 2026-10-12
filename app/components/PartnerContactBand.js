import Reveal from "./Reveal";
import SubSec from "./SubSec";

export default function PartnerContactBand({ orgName, desc, contact, email, phone }) {
  return (
    <SubSec gray label={orgName} title={desc}>
      <Reveal>
        <table className="specTable">
          <tbody>
            <tr>
              <th>담당</th>
              <td>{contact}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{email}</td>
            </tr>
            <tr>
              <th>Tel</th>
              <td>{phone}</td>
            </tr>
          </tbody>
        </table>
      </Reveal>
    </SubSec>
  );
}
