exports.getCategories = (req, res) => {
  res.json([
    { id: 1, name: '24x7 Medical' },
    { id: 2, name: 'Night Mechanic' },
    { id: 3, name: 'Blood Donor' },
    { id: 4, name: 'Ambulance' }
  ]);
};

exports.getNearbyServices = (req, res) => {
  const { lat, lng, radius = 5 } = req.query;
  if (!lat || !lng) return res.status(400).json({ error: 'lat and lng are required' });
  res.json({ message: 'Nearby services endpoint working', lat, lng, radius, services: [] });
};