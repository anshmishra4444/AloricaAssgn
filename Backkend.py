
from fastapi import FastAPI, Request
from pydantic import BaseModel
import os
import httpx
from dotenv import load_dotenv


load_dotenv()
OPENAI_KEY = os.getenv("OPENAI_API_KEY")


app = FastAPI()


class LogItem(BaseModel):
user_id: str | None
event_type: str
payload: dict


@app.post('/api/log')
async def log_event(item: LogItem):
# store or process anonymized event
print('LOG', item.dict())
return {'status': 'ok'}


@app.post('/api/ai/message')
async def ai_message(request: Request):
body = await request.json()
prompt = body.get('prompt')
if not OPENAI_KEY:
return {'error': 'OpenAI key not configured'}
# call OpenAI Chat API (simple proxy)
async with httpx.AsyncClient() as client:
res = await client.post(
'https://api.openai.com/v1/chat/completions',
headers={'Authorization': f'Bearer {OPENAI_KEY}'},
json={
'model': 'gpt-4o-mini',
'messages': [{'role': 'user', 'content': prompt}],
'max_tokens': 200
}
)
return res.json()