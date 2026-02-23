const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateTicketPDF = (ticketData, filePath) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const stream = fs.createWriteStream(filePath);

        doc.pipe(stream);

        // Add content
        doc.fontSize(25).text('Event Ticket', 100, 50);
        doc.fontSize(16).text(`Event: ${ticketData.eventName}`, 100, 100);
        doc.text(`Date: ${new Date(ticketData.eventDate).toLocaleString()}`, 100, 130);
        doc.text(`Location: ${ticketData.eventLocation}`, 100, 160);
        doc.text(`Type: ${ticketData.ticketType}`, 100, 190);
        doc.text(`Price: ${ticketData.price} €`, 100, 220);
        doc.text(`Attendee: ${ticketData.userName}`, 100, 250);

        // Add QR Code image
        const qrImage = ticketData.qrCode.split(',')[1]; // Remove data:image/png;base64,
        doc.image(Buffer.from(qrImage, 'base64'), 100, 300, { width: 150 });

        doc.end();

        stream.on('finish', () => resolve(filePath));
        stream.on('error', (err) => reject(err));
    });
};

module.exports = { generateTicketPDF };
