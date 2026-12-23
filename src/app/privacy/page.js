import { pageInfo, Policy } from '../about/Company';

const points = [
  {
    title: "Data Protection",
    desc: "We employ industry-standard encryption and security measures to protect your personal information from unauthorized access."
  },
  {
    title: "Information Collection",
    desc: "We collect only necessary information to provide our services. Your data is never sold or shared with third parties without consent."
  },
  {
    title: "Transparency",
    desc: "You have full visibility into how your data is used. We provide clear, accessible information about our data practices."
  },
  {
    title: "Data Retention",
    desc: "We retain your information only as long as necessary for the purposes outlined in our privacy policy."
  },
  {
    title: "International Transfers",
    desc: "Your data is processed securely within India. We comply with all applicable data protection regulations."
  },
  {
    title: "Your Rights",
    desc: "You have the right to access, correct, or delete your personal information. Contact us for any privacy-related requests."
  }
];

const notes = [
  "We collect only what's necessary to serve you better",
  "Your data is encrypted and stored securely",
  "You control your information - access, modify, or delete",
  "We never sell your data to third parties",
  "Regular security audits ensure ongoing protection"
];

const title = 'Privacy Policy';
const intro = 'Your privacy is our priority. We are committed to protecting your personal information and maintaining transparency in our data practices.';

export const metadata = pageInfo('privacy', title, intro);

export default function Privacy() {
  return (
    <Policy
      title={title} intro={intro} points={points} notes={notes}
      notesTitle="Data Principles"
      context="Have questions about our privacy practices? Our team is here to help."
      topic="Privacy request"
      action="Contact privacy team"
      other="Terms of Service"
      otherPath="/terms/"
    />
  );
}
