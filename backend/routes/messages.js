import express from 'express';
import { supabase } from '../db/supabase.js';

const router = express.Router();

// GET all messages
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new message
router.post('/', async (req, res) => {
    const { sender, avatar, text, time, unread, isSystem } = req.body;
    try {
        const { data, error } = await supabase
            .from('messages')
            .insert([
                { sender, avatar, text, time, unread, is_system: isSystem }
            ])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
