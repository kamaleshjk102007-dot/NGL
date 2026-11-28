import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { UAParser } from 'ua-parser-js';
import db from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      username, 
      question, 
      gameSlug = 'ngl_ask_anything', 
      deviceId,
      senderInstagram
    } = body;

    if (!username || !question) {
      return NextResponse.json({ error: 'Username and question are required' }, { status: 400 });
    }

    if (question.length > 300) {
      return NextResponse.json({ error: 'Question exceeds 300 characters' }, { status: 400 });
    }

    const user = db.prepare('SELECT id, username FROM users WHERE username = ?').get(username.toLowerCase()) as { id: string, username: string } | undefined;
    if (!user) {
      return NextResponse.json({ error: 'Recipient not found' }, { status: 404 });
    }

    const headers = request.headers;
    const uaString = headers.get('user-agent') || '';
    const parser = new UAParser(uaString);
    const os = parser.getOS().name || '';
    const browser = parser.getBrowser().name || '';
    
    // Detect if accessed inside Instagram in-app browser
    const isInstagramBrowser = uaString.toLowerCase().includes('instagram');
    const deviceType = isInstagramBrowser 
      ? `Instagram (${os})` 
      : os.toLowerCase().includes('ios') || os.toLowerCase().includes('mac')
      ? 'iPhone / iOS'
      : os.toLowerCase().includes('android')
      ? 'Android'
      : 'Desktop (' + (browser || 'Chrome') + ')';

    const forwardedFor = headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';
    const clientIpHash = crypto.createHash('sha256').update(clientIp + 'salt').digest('hex').substring(0, 16);

    let city = 'Chennai';
    let region = 'Tamil Nadu';
    let country = 'India';

    const messageId = 'msg_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    const hintId = 'hint_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);

    const insertTransaction = db.transaction(() => {
      db.prepare(`
        INSERT INTO messages (id, recipient_id, content, game_slug, sender_instagram, is_read, is_favorite, created_at)
        VALUES (?, ?, ?, ?, ?, 0, 0, datetime('now'))
      `).run(messageId, user.id, question.trim(), gameSlug, senderInstagram ? senderInstagram.trim().replace(/^@/, '') : null);

      db.prepare(`
        INSERT INTO message_hints (id, message_id, device_type, city, region, country, client_user_agent, client_ip_hash, time_hint)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      `).run(hintId, messageId, deviceType, city, region, country, uaString, clientIpHash);
    });

    insertTransaction();

    return NextResponse.json({
      success: true,
      questionId: messageId,
      userRegion: country,
    });
  } catch (error) {
    console.error('Submit API error:', error);
    return NextResponse.json({ error: 'Failed to submit anonymous message' }, { status: 500 });
  }
}
