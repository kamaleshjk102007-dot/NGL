import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const filter = searchParams.get('filter') || 'all';
    const queryUsername = searchParams.get('username');

    let recipientId: string | null = null;

    if (queryUsername) {
      const user = db.prepare('SELECT id FROM users WHERE username = ?').get(queryUsername.toLowerCase()) as { id: string } | undefined;
      if (user) {
        recipientId = user.id;
      }
    }

    let query = `
      SELECT 
        m.id,
        m.content,
        m.game_slug,
        m.sender_instagram,
        m.is_read,
        m.is_favorite,
        m.category,
        m.notes,
        m.created_at,
        h.device_type,
        h.city,
        h.region,
        h.country,
        h.time_hint
      FROM messages m
      LEFT JOIN message_hints h ON m.id = h.message_id
    `;

    const params: (string | number)[] = [];

    if (recipientId) {
      query += ' WHERE m.recipient_id = ?';
      params.push(recipientId);
    }

    if (filter === 'favorites') {
      query += (recipientId ? ' AND' : ' WHERE') + ' m.is_favorite = 1';
    } else if (filter === 'unread') {
      query += (recipientId ? ' AND' : ' WHERE') + ' m.is_read = 0';
    }

    query += ' ORDER BY m.created_at DESC';

    const messages = db.prepare(query).all(...params);

    return NextResponse.json(messages);
  } catch (error) {
    console.error('Messages API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
