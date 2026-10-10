const { Airport, City, Country } = require('../models');
const { Op } = require('sequelize');

// контроллер аэропортов
// получение всех аэропортов с информацией о городе и стране
exports.getAllAirports = async (req, res) => {
  try {
    const airports = await Airport.findAll({
      include: [
        {
          model: City,
          include: [Country]
        }
      ]
    });

    const formattedAirports = airports.map(airport => ({
      code: airport.code,
      name: airport.name,
      city: airport.City?.name || '',
      country: airport.City?.Country?.name || '',
      id: airport.id
    }));

    res.json(formattedAirports);
  } catch (error) {
    console.error('Error fetching airports:', error);
    res.status(500).json({ message: 'Error fetching airports' });
  }
};

// поиск аэропортов по коду, названию, городу или стране
exports.searchAirports = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.length < 1) {
      return res.json([]);
    }

    const searchQuery = `%${query}%`;

    const airports = await Airport.findAll({
      include: [
        {
          model: City,
          include: [Country]
        }
      ],
      where: {
        [Op.or]: [
          { code: { [Op.iLike]: searchQuery } },
          { name: { [Op.iLike]: searchQuery } },
          { '$City.name$': { [Op.iLike]: searchQuery } },
          { '$City.Country.name$': { [Op.iLike]: searchQuery } }
        ]
      },
      limit: 5,
      subQuery: false
    });

    const formattedAirports = airports.map(airport => ({
      code: airport.code,
      name: airport.name,
      city: airport.City?.name || '',
      country: airport.City?.Country?.name || '',
      id: airport.id
    }));

    res.json(formattedAirports);
  } catch (error) {
    console.error('Error searching airports:', error);
    res.status(500).json({ message: 'Error searching airports' });
  }
};

// получение списка стран
exports.getCountries = async (req, res) => {
  try {
    const countries = await Country.findAll({
      attributes: ['id', 'name'],
      order: [['name', 'ASC']]
    });

    res.json(countries);
  } catch (error) {
    console.error('Error fetching countries:', error);
    res.status(500).json({ message: 'Error fetching countries' });
  }
};

// получение списка городов
exports.getCities = async (req, res) => {
  try {
    const cities = await City.findAll({
      include: [Country],
      attributes: ['id', 'name', 'country_id'],
      order: [['name', 'ASC']]
    });

    const formattedCities = cities.map(city => ({
      id: city.id,
      name: city.name,
      country: city.Country?.name || '',
      countryId: city.country_id
    }));

    res.json(formattedCities);
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ message: 'Error fetching cities' });
  }
};
