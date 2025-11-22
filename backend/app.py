from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from openai import AzureOpenAI
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize Azure client
client = AzureOpenAI(
	api_key=os.getenv("AZURE_OPENAI_API_KEY"),
	azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
	api_version=os.getenv("AZURE_OPENAI_API_VERSION")
)

@app.route("/api/azureai", methods=["POST"])
def secure_api():
	try:
		data = request.json
		prompt = data.get("prompt")
		model = data.get("model", "gpt-4o-mini")

		if not prompt:
			return jsonify({"error": "Prompt required"}), 400

		response = client.chat.completions.create(
			model=model,
			messages=[
				{"role": "system", "content": "You are a helpful assistant"},
				{"role": "user", "content": prompt}
			],
			temperature=0.7,
			max_tokens=256,
			top_p=0.6,
			frequency_penalty=0.7
		)

		answer = response.choices[0].message.content

		return jsonify({
			"success": True,
			"data": answer
		}), 200

	except Exception as e:
		print("🔥 BACKEND ERROR:", e)
		return jsonify({
			"error": "Azure API error",
			"details": str(e)
		}), 500


@app.route("/", methods=["GET"])
def home():
	return "Secure API for Azure OpenAI is running!"

if __name__ == "__main__":
	print("🚀 Backend running at http://127.0.0.1:5000")
	app.run(host="0.0.0.0", port=5000, debug=True)