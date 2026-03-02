import { Router } from 'express';
import db from './db';

const router = Router();

// GET /services
router.get('/services', (req, res) => {
  try {
    const services = db.prepare('SELECT * FROM services ORDER BY id DESC').all();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// GET /services/:id
router.get('/services/:id', (req, res) => {
  try {
    const service = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// POST /services
router.post('/services', (req, res) => {
  const { name, category, status, target_segment_short } = req.body;
  if (!name || !category) {
    return res.status(400).json({ error: 'Name and category are required' });
  }

  try {
    const insertService = db.prepare(`
      INSERT INTO services (name, category, status, target_segment_short, last_reviewed_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `);
    const result = insertService.run(name, category, status || 'active', target_segment_short || '');
    const serviceId = result.lastInsertRowid;

    // Create empty canvas for new service
    const insertCanvas = db.prepare(`
      INSERT INTO value_canvas (service_id) VALUES (?)
    `);
    insertCanvas.run(serviceId);

    const newService = db.prepare('SELECT * FROM services WHERE id = ?').get(serviceId);
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// PUT /services/:id
router.put('/services/:id', (req, res) => {
  const { name, category, status, target_segment_short } = req.body;
  try {
    const update = db.prepare(`
      UPDATE services 
      SET name = ?, category = ?, status = ?, target_segment_short = ?, last_reviewed_at = datetime('now')
      WHERE id = ?
    `);
    const result = update.run(name, category, status, target_segment_short, req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Service not found' });
    
    const updatedService = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// DELETE /services/:id
router.delete('/services/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM services WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

// GET /services/:id/canvas
router.get('/services/:id/canvas', (req, res) => {
  try {
    const canvas = db.prepare('SELECT * FROM value_canvas WHERE service_id = ?').get(req.params.id);
    if (!canvas) return res.status(404).json({ error: 'Canvas not found' });
    res.json(canvas);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch canvas' });
  }
});

// PUT /services/:id/canvas
router.put('/services/:id/canvas', (req, res) => {
  const {
    customer_segment_name,
    customer_jobs,
    pains,
    gains,
    products_services,
    pain_relievers,
    gain_creators,
    notes_internal
  } = req.body;

  try {
    const update = db.prepare(`
      UPDATE value_canvas SET
        customer_segment_name = ?,
        customer_jobs = ?,
        pains = ?,
        gains = ?,
        products_services = ?,
        pain_relievers = ?,
        gain_creators = ?,
        notes_internal = ?
      WHERE service_id = ?
    `);
    
    const result = update.run(
      customer_segment_name,
      customer_jobs,
      pains,
      gains,
      products_services,
      pain_relievers,
      gain_creators,
      notes_internal,
      req.params.id
    );

    if (result.changes === 0) {
      // If no canvas exists yet, insert it
      const insert = db.prepare(`
        INSERT INTO value_canvas (
          service_id, customer_segment_name, customer_jobs, pains, gains,
          products_services, pain_relievers, gain_creators, notes_internal
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      insert.run(
        req.params.id, customer_segment_name, customer_jobs, pains, gains,
        products_services, pain_relievers, gain_creators, notes_internal
      );
    }

    // Update last_reviewed_at in services table
    db.prepare("UPDATE services SET last_reviewed_at = datetime('now') WHERE id = ?").run(req.params.id);

    const updatedCanvas = db.prepare('SELECT * FROM value_canvas WHERE service_id = ?').get(req.params.id);
    res.json(updatedCanvas);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update canvas' });
  }
});

export default router;
