import os
from dotenv import load_dotenv
import anthropic

# 1. Load environment
load_dotenv()

key = os.getenv("ANTHROPIC_API_KEY")
print(f"API Key Found: {'Yes' if key else 'No'}")

if key:
    print(f"Key Prefix: {key[:7]}...")
    # Attempt a small test call
    client = anthropic.Anthropic(api_key=key)
    try:
        response = client.messages.create(
            model="claude-3-haiku-20240307",
            max_tokens=10,
            messages=[{"role": "user", "content": "Hello"}]
        )
        print("API Call Successful!")
        print(f"Response: {response.content[0].text}")
    except Exception as e:
        print(f"API Call Failed: {str(e)}")
else:
    print("Error: ANTHROPIC_API_KEY is not set in .env")
