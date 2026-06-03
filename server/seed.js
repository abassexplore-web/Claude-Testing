require('dotenv').config();
const db = require('./db');
const bcrypt = require('bcryptjs');

console.log('Seeding database...');

// Categories
const categories = [
  { id: 'Government', label: 'Government', icon: '🏛️', color: '#0066ff', bg: '#e8f0fe' },
  { id: 'NGO', label: 'NGOs', icon: '🤝', color: '#00c896', bg: '#e6faf5' },
  { id: 'Technology', label: 'Technology', icon: '💻', color: '#6c63ff', bg: '#ede9fe' },
  { id: 'Banking', label: 'Banking', icon: '🏦', color: '#f59e0b', bg: '#fef3c7' },
  { id: 'Education', label: 'Education', icon: '🎓', color: '#ef4444', bg: '#fee2e2' },
  { id: 'Healthcare', label: 'Healthcare', icon: '🏥', color: '#10b981', bg: '#d1fae5' },
  { id: 'Private', label: 'Private', icon: '🏢', color: '#8b5cf6', bg: '#ede9fe' },
  { id: 'Media', label: 'Media', icon: '📺', color: '#ec4899', bg: '#fce7f3' },
  { id: 'Transport', label: 'Transport', icon: '🚌', color: '#0ea5e9', bg: '#e0f2fe' },
  { id: 'Energy', label: 'Energy', icon: '⚡', color: '#f97316', bg: '#ffedd5' },
];

const insertCat = db.prepare(`INSERT OR REPLACE INTO categories VALUES (?,?,?,?,?)`);
for (const c of categories) insertCat.run(c.id, c.label, c.icon, c.color, c.bg);

// Organizations
const organizations = [
  { name: 'National Revenue Authority', category: 'Government', description: 'The National Revenue Authority is responsible for the assessment and collection of domestic tax revenue and border tax and customs duties for Sierra Leone.', website: 'https://www.nra.gov.sl', logo: '🏛️', location: 'Freetown, Sierra Leone', rating: 4.2, review_count: 1240, verified: 1, featured: 1, phone: '+232-22-220-170', email: 'info@nra.gov.sl', founded: '2002', tags: JSON.stringify(['Tax', 'Revenue', 'Government']) },
  { name: 'Ministry of Finance', category: 'Government', description: 'Responsible for fiscal policy formulation, national budget preparation and management, and oversight of public financial management.', website: 'https://www.mof.gov.sl', logo: '💰', location: 'Freetown, Sierra Leone', rating: 3.9, review_count: 876, verified: 1, featured: 1, phone: null, email: 'info@mof.gov.sl', founded: '1961', tags: JSON.stringify(['Finance', 'Budget', 'Policy']) },
  { name: 'Bank of Sierra Leone', category: 'Banking', description: "The central bank of Sierra Leone, responsible for monetary policy, financial stability, and regulation of the banking sector.", website: 'https://www.bsl.gov.sl', logo: '🏦', location: 'Freetown, Sierra Leone', rating: 4.5, review_count: 2103, verified: 1, featured: 1, phone: '+232-22-226-501', email: 'info@bsl.gov.sl', founded: '1964', tags: JSON.stringify(['Central Bank', 'Monetary Policy', 'Finance']) },
  { name: 'Rokel Commercial Bank', category: 'Banking', description: "One of Sierra Leone's oldest commercial banks, offering a full range of banking services to individuals, businesses, and government entities.", website: 'https://www.rokelbank.com', logo: '💳', location: 'Freetown, Sierra Leone', rating: 4.1, review_count: 1532, verified: 1, featured: 0, phone: '+232-22-225-241', email: null, founded: '1917', tags: JSON.stringify(['Commercial Bank', 'Loans', 'Savings']) },
  { name: 'Fourah Bay College', category: 'Education', description: 'The oldest university in West Africa, established in 1827. Offers undergraduate and postgraduate programs across arts, sciences, engineering, and law.', website: 'https://www.fbcusl.edu.sl', logo: '🎓', location: 'Freetown, Sierra Leone', rating: 4.7, review_count: 3218, verified: 1, featured: 1, phone: null, email: 'info@fbcusl.edu.sl', founded: '1827', tags: JSON.stringify(['University', 'Research', 'Higher Education']) },
  { name: 'Ernest Bai Koroma University', category: 'Education', description: 'A public university offering programs in science, technology, engineering and mathematics with a focus on innovation and technical development.', website: 'https://www.ebkust.edu.sl', logo: '🔬', location: 'Makeni, Sierra Leone', rating: 4.3, review_count: 987, verified: 1, featured: 0, phone: null, email: null, founded: '2019', tags: JSON.stringify(['STEM', 'University', 'Technology']) },
  { name: 'Connaught Hospital', category: 'Healthcare', description: "Sierra Leone's premier teaching hospital providing comprehensive medical care, specialist services, and training for healthcare professionals.", website: 'https://www.connaughthospital.gov.sl', logo: '🏥', location: 'Freetown, Sierra Leone', rating: 3.8, review_count: 2456, verified: 1, featured: 1, phone: '+232-22-222-456', email: null, founded: '1912', tags: JSON.stringify(['Hospital', 'Emergency', 'Teaching Hospital']) },
  { name: "Children's Development Initiative", category: 'NGO', description: "An NGO focused on improving children's access to education, healthcare, and nutrition across rural Sierra Leone communities.", website: 'https://www.cdi-sl.org', logo: '🤝', location: 'Freetown, Sierra Leone', rating: 4.6, review_count: 743, verified: 1, featured: 0, phone: null, email: 'contact@cdi-sl.org', founded: '2005', tags: JSON.stringify(['Children', 'Education', 'Health', 'Rural']) },
  { name: 'Africell Sierra Leone', category: 'Technology', description: 'Leading telecommunications provider offering mobile voice, data, and digital financial services across Sierra Leone.', website: 'https://www.africell.com/sl', logo: '📱', location: 'Freetown, Sierra Leone', rating: 4.4, review_count: 5621, verified: 1, featured: 1, phone: '+232-77-777-777', email: null, founded: '2005', tags: JSON.stringify(['Telecom', 'Mobile', 'Internet', '4G']) },
  { name: 'Orange Sierra Leone', category: 'Technology', description: 'Major mobile network operator providing voice, data, and mobile money services under the Orange Money brand.', website: 'https://www.orange.sl', logo: '🟠', location: 'Freetown, Sierra Leone', rating: 4.2, review_count: 4312, verified: 1, featured: 0, phone: null, email: null, founded: '2007', tags: JSON.stringify(['Telecom', 'Mobile Money', 'Internet']) },
  { name: 'Sierra Leone Broadcasting Corporation', category: 'Media', description: 'The national public broadcaster of Sierra Leone, providing radio and television programming in English and local languages.', website: 'https://www.slbc.sl', logo: '📺', location: 'Freetown, Sierra Leone', rating: 3.7, review_count: 892, verified: 1, featured: 0, phone: '+232-22-230-007', email: null, founded: '1934', tags: JSON.stringify(['TV', 'Radio', 'Public Media']) },
  { name: 'Sierra Leone Roads Authority', category: 'Transport', description: 'Government agency responsible for the management, development, and maintenance of the national road network.', website: 'https://www.slra.gov.sl', logo: '🚌', location: 'Freetown, Sierra Leone', rating: 3.5, review_count: 634, verified: 1, featured: 0, phone: null, email: 'info@slra.gov.sl', founded: '2002', tags: JSON.stringify(['Roads', 'Infrastructure', 'Transport']) },
  { name: 'Electricity Distribution and Supply Authority', category: 'Energy', description: 'Responsible for electricity distribution, supply, metering, and billing services across Sierra Leone.', website: 'https://www.edsa.gov.sl', logo: '⚡', location: 'Freetown, Sierra Leone', rating: 3.2, review_count: 1876, verified: 1, featured: 0, phone: '+232-22-222-888', email: null, founded: '2011', tags: JSON.stringify(['Electricity', 'Power', 'Utility']) },
  { name: 'Médecins Sans Frontières Sierra Leone', category: 'NGO', description: 'Providing emergency medical care in conflict zones and areas with inadequate healthcare, including maternal care and disease outbreak response.', website: 'https://www.msf.org', logo: '🏥', location: 'Multiple Locations', rating: 4.8, review_count: 2134, verified: 1, featured: 1, phone: null, email: null, founded: '1971', tags: JSON.stringify(['Emergency Medicine', 'Humanitarian', 'Healthcare']) },
  { name: 'Standard Chartered Bank SL', category: 'Banking', description: 'International bank offering personal, business, and corporate banking services with a long history in Sierra Leone.', website: 'https://www.sc.com/sl', logo: '🌐', location: 'Freetown, Sierra Leone', rating: 4.3, review_count: 1267, verified: 1, featured: 0, phone: null, email: null, founded: '1894', tags: JSON.stringify(['International Bank', 'Trade Finance', 'Personal Banking']) },
  { name: 'Milton Margai Technical University', category: 'Education', description: 'Technical university providing vocational, technical, and professional training in engineering, business, and applied sciences.', website: 'https://www.mmtu.edu.sl', logo: '⚙️', location: 'Freetown, Sierra Leone', rating: 4.0, review_count: 756, verified: 1, featured: 0, phone: null, email: null, founded: '1959', tags: JSON.stringify(['Technical', 'Vocational', 'Engineering']) },
  { name: 'Sierra Leone Commercial Bank', category: 'Banking', description: 'A government-owned commercial bank serving individuals, SMEs, and institutions with diverse financial products.', website: 'https://www.slcb.sl', logo: '💼', location: 'Freetown, Sierra Leone', rating: 3.9, review_count: 987, verified: 1, featured: 0, phone: null, email: null, founded: '1973', tags: JSON.stringify(['Commercial Bank', 'SME', 'Government']) },
  { name: 'UNICEF Sierra Leone', category: 'NGO', description: "Working to protect children's rights and improve child welfare through programs in education, health, nutrition, and water & sanitation.", website: 'https://www.unicef.org/sierraleone', logo: '🌍', location: 'Freetown, Sierra Leone', rating: 4.7, review_count: 1893, verified: 1, featured: 1, phone: null, email: null, founded: '1946', tags: JSON.stringify(['Children', 'UN', 'Development']) },
  { name: 'Sierra Leone Police', category: 'Government', description: 'The national police force responsible for law enforcement, crime prevention, and maintaining public safety across Sierra Leone.', website: 'https://www.slp.gov.sl', logo: '👮', location: 'National', rating: 3.6, review_count: 2341, verified: 1, featured: 0, phone: '+232-999', email: null, founded: '1829', tags: JSON.stringify(['Law Enforcement', 'Security', 'Public Safety']) },
  { name: 'Sierratel', category: 'Technology', description: 'The national telecommunications company providing fixed-line, internet, and broadband services across Sierra Leone.', website: 'https://www.sierratel.sl', logo: '📡', location: 'Freetown, Sierra Leone', rating: 3.4, review_count: 654, verified: 1, featured: 0, phone: null, email: null, founded: '1963', tags: JSON.stringify(['Internet', 'Fixed-line', 'Broadband']) },
];

const existingCount = db.prepare('SELECT COUNT(*) as cnt FROM organizations').get().cnt;
if (existingCount === 0) {
  const insertOrg = db.prepare(`
    INSERT INTO organizations (name, category, description, website, logo, location, rating, review_count, verified, featured, phone, email, founded, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const o of organizations) {
    insertOrg.run(o.name, o.category, o.description, o.website, o.logo, o.location, o.rating, o.review_count, o.verified, o.featured, o.phone, o.email, o.founded, o.tags);
  }
  console.log(`Inserted ${organizations.length} organizations`);
} else {
  console.log(`Skipped org seed (${existingCount} already exist)`);
}

// Seed sample reviews
const reviewCount = db.prepare('SELECT COUNT(*) as cnt FROM reviews').get().cnt;
if (reviewCount === 0) {
  const sampleReviews = [
    { org_id: 1, author_name: 'Amara K.', rating: 5, body: 'Very professional and helpful staff. Easy to navigate their website for tax returns.' },
    { org_id: 1, author_name: 'Mohamed B.', rating: 4, body: 'Good services but response time could improve. Overall satisfied.' },
    { org_id: 3, author_name: 'Fatima S.', rating: 5, body: 'The Bank of Sierra Leone is doing great work stabilizing the economy.' },
    { org_id: 5, author_name: 'Ibrahim D.', rating: 5, body: 'Proud to be an alumni of FBC. Best university in West Africa!' },
    { org_id: 9, author_name: 'Adama T.', rating: 4, body: 'Africell has the best 4G coverage in Freetown. Customer service is responsive.' },
    { org_id: 14, author_name: 'Sarah M.', rating: 5, body: 'MSF saved my cousin\'s life. Amazing humanitarian work they do.' },
  ];
  const insertReview = db.prepare(`INSERT INTO reviews (org_id, author_name, rating, body) VALUES (?,?,?,?)`);
  for (const r of sampleReviews) insertReview.run(r.org_id, r.author_name, r.rating, r.body);
  console.log('Inserted sample reviews');
}

// Seed admin user
const adminExists = db.prepare('SELECT COUNT(*) as cnt FROM admins').get().cnt;
if (adminExists === 0) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', hash);
  console.log('Admin user created → username: admin | password: admin123');
}

console.log('Seed complete.');
process.exit(0);
