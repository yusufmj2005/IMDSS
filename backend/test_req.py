import requests

response = requests.post(
    'http://localhost:8000/api/chat',
    json={'message': 'hello', 'history': []}
)
import json
with open('response.json', 'w', encoding='utf-8') as f:
    json.dump(response.json(), f, ensure_ascii=False)
