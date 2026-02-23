const { sequelize, User } = require('./models');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const seed = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync(); // Ensure tables exist

        // Create Admin
        const adminEmail = 'admin@example.com';
        const adminExists = await User.findOne({ where: { email: adminEmail } });

        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await User.create({
                nom: 'Admin',
                prenom: 'Super',
                email: adminEmail,
                password: hashedPassword,
                role: 'ADMIN',
                phone: '0000000000'
            });
            console.log('Admin user created: admin@example.com / admin123');
        } else {
            console.log('Admin user already exists.');
        }

        // Create Organizer
        const orgEmail = 'org@example.com';
        const orgExists = await User.findOne({ where: { email: orgEmail } });

        if (!orgExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('org123', salt);

            await User.create({
                nom: 'Organizer',
                prenom: 'Main',
                email: orgEmail,
                password: hashedPassword,
                role: 'ORGANISATEUR',
                phone: '1111111111'
            });
            console.log('Organizer user created: org@example.com / org123');
        } else {
            console.log('Organizer user already exists.');
        }

        console.log('Seeding completed.');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seed();
