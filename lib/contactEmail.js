export function formatContactEmail({
  firstName,
  lastName,
  email,
  company,
  role,
  message,
  buildWindow,
  ownerSponsor,
  oversightHeadache,
}) {
  return [
    `Name:    ${firstName} ${lastName}`,
    `Email:   ${email}`,
    `Company: ${company}`,
    `Role:    ${role || 'Not specified'}`,
    `Expected build window and approximate spread size: ${buildWindow || 'Not specified'}`,
    `Owner-side sponsor: ${ownerSponsor || 'Not specified'}`,
    `Biggest oversight headache on the last build: ${oversightHeadache || 'Not specified'}`,
    `Message: ${message || 'None'}`,
  ].join('\n');
}
