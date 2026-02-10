import {db} from '../db/index.js'
import {urlsTable} from '../models/index.js'

export async function createUrl(shortCode, url, userId) {
    console.log("abcd",shortCode,url,userId);
        const [result] = await db.insert(urlsTable).values({
    shortCode,
    target_URL: url,
    userId
  }).returning({
    id: urlsTable.id,
    shortCode: urlsTable.shortCode,
    targetUrl: urlsTable.target_URL
  })
  
  return result;
}