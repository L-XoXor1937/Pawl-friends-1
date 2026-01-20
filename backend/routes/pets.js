import express from 'express';
import { supabase } from '../db/supabase.js';

const router = express.Router();

// GET all pets
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('pets')
            .select('*');

        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET query pets (search)
router.get('/search', async (req, res) => {
    const { q } = req.query;
    try {
        let query = supabase.from('pets').select('*');

        if (q) {
            query = query.ilike('name', `%${q}%`);
            // Simplified search for now. Could expad to breed, etc.
        }

        const { data, error } = await query;
        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single pet
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const { data, error } = await supabase
            .from('pets')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
