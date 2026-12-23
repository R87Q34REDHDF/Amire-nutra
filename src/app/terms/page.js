import { pageInfo, Policy } from '../about/Company';

const points = [
  {
    title: "Agreement Terms",
    desc: "By using our services, you agree to these terms. Please read them carefully as they govern your relationship with Admire Nutra."
  },
  {
    title: "Service Scope",
    desc: "We provide white-label manufacturing, custom formulation, and related services. Specific terms are outlined in individual service agreements."
  },
  {
    title: "Legal Compliance",
    desc: "All services comply with Indian laws, including FSSAI regulations, FDA guidelines, and international quality standards."
  },
  {
    title: "Limitations",
    desc: "Our liability is limited as specified in service agreements. We recommend reviewing terms before engaging in business."
  },
  {
    title: "User Responsibilities",
    desc: "Clients must provide accurate information, comply with regulations, and maintain confidentiality of shared proprietary information."
  },
  {
    title: "Amendments",
    desc: "We reserve the right to update these terms. Continued use of services constitutes acceptance of updated terms."
  }
];

const notes = [
  "Written agreements required for all services",
  "Payment terms vary by project scope",
  "Intellectual property rights protected",
  "Dispute resolution through arbitration",
  "Confidentiality agreements mandatory",
  "Quality standards guaranteed",
  "Regulatory compliance assured",
  "Continuous improvement commitment"
];

const title = 'Terms of Service';
const intro = 'These terms govern your relationship with Admire Nutra. Understanding them ensures a smooth partnership and clear expectations.';

export const metadata = pageInfo('terms', title, intro);

export default function Terms() {
  return (
    <Policy
      title={title} intro={intro} points={points} notes={notes}
      notesTitle="Important Notes"
      context="Need clarification on any terms? Our legal team is ready to assist."
      topic="Terms of service"
      action="Contact legal team"
      other="Privacy Policy"
      otherPath="/privacy/"
    />
  );
}
