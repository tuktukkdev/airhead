const { Airport, City, Country, Route } = require('../models');
const { Op } = require('sequelize');

// контроллер маршрутов и аэропортов
// получить или создать аэропорт (автодобавление города/страны)
exports.getOrCreateAirport = async (req, res) => {
  try {
    const { code, city, country } = req.body;

    if (!code || !city || !country) {
      return res.status(400).json({ message: 'Code, city, and country are required' });
    }

    const [countryRecord] = await Country.findOrCreate({
      where: { name: country },
      defaults: { name: country }
    });

    const [cityRecord] = await City.findOrCreate({
      where: { name: city, country_id: countryRecord.id },
      defaults: { name: city, country_id: countryRecord.id }
    });

    const [airport] = await Airport.findOrCreate({
      where: { code: code.toUpperCase() },
      defaults: { 
        code: code.toUpperCase(), 
        name: `${city}, ${country}`,
        city_id: cityRecord.id 
      },
      include: [{ model: City, include: [Country] }]
    });

    res.json({ 
      id: airport.id,
      code: airport.code,
      name: airport.name,
      city: cityRecord.name,
      country: countryRecord.name
    });
  } catch (error) {
    console.error('Error getting/creating airport:', error);
    res.status(500).json({ message: 'Error processing airport' });
  }
};

// получить или создать маршрут между двумя аэропортами
exports.getOrCreateRoute = async (req, res) => {
  try {
    const { fromAirportId, toAirportId } = req.body;

    if (!fromAirportId || !toAirportId) {
      return res.status(400).json({ message: 'From and To airport IDs are required' });
    }

    if (fromAirportId === toAirportId) {
      return res.status(400).json({ message: 'From and To airports must be different' });
    }

    const [route] = await Route.findOrCreate({
      where: { 
        from_airport_id: fromAirportId,
        to_airport_id: toAirportId
      },
      defaults: {
        from_airport_id: fromAirportId,
        to_airport_id: toAirportId
      }
    });

    res.json({ 
      id: route.id,
      from_airport_id: route.from_airport_id,
      to_airport_id: route.to_airport_id
    });
  } catch (error) {
    console.error('Error getting/creating route:', error);
    res.status(500).json({ message: 'Error processing route' });
  }
};
