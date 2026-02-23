const { Event, EventImage, User } = require('../models');
const { Op } = require('sequelize');

exports.createEvent = async (req, res) => {
    try {
        const { titre, description, date_event, lieu, categorie, capacite, prix_base } = req.body;

        // Create Event
        const event = await Event.create({
            titre,
            description,
            date_event,
            lieu,
            categorie,
            capacite,
            prix_base,
            organisateur_id: req.user.id
        });

        // Handle Image Upload if exists
        if (req.file) {
            await EventImage.create({
                image_path: req.file.path,
                event_id: event.id
            });
        }

        res.status(201).json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getEvents = async (req, res) => {
    try {
        const { search, category } = req.query;
        let whereClause = {
            status: { [Op.or]: ['published', 'validated'] } // Show published or validated events
        };

        if (search) {
            whereClause.titre = { [Op.like]: `%${search}%` };
        }
        if (category) {
            whereClause.categorie = category;
        }

        const events = await Event.findAll({
            where: whereClause,
            include: [
                { model: EventImage, as: 'images' },
                { model: User, as: 'organisateur', attributes: ['nom', 'prenom'] }
            ]
        });

        res.json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id, {
            include: [
                { model: EventImage, as: 'images' },
                { model: User, as: 'organisateur', attributes: ['nom', 'prenom'] }
            ]
        });

        if (!event) return res.status(404).json({ message: 'Event not found' });

        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getMyEvents = async (req, res) => {
    try {
        const events = await Event.findAll({
            where: { organisateur_id: req.user.id },
            include: [{ model: EventImage, as: 'images' }]
        });
        res.json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);

        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Ensure user is owner
        if (event.organisateur_id !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await event.update(req.body);

        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);

        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Ensure user is owner or admin
        if (event.organisateur_id !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await event.destroy();

        res.json({ message: 'Event removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.publishEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organisateur_id !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        event.status = 'published';
        await event.save();
        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.validateEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        event.status = 'validated';
        await event.save();
        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
}
