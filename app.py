from flask import Flask, render_template_string
import requests

app = Flask(__name__)

# Sample AQI data fetch (replace with real API)
def get_aqi_data():
    # Placeholder - integrate CPCB or OpenAQ API
    return {
        "city": "Hyderabad",
        "aqi": 125,
        "category": "Moderate",
        "pm25": 45.2,
        "pm10": 78.5
    }

@app.route('/')
def dashboard():
    data = get_aqi_data()
    html = """
    <h1>Hyderabad AQI Dashboard</h1>
    <p>Current AQI: {{ aqi }} ({{ category }})</p>
    <p>PM2.5: {{ pm25 }} µg/m³</p>
    <p>PM10: {{ pm10 }} µg/m³</p>
    """
    return render_template_string(html, **data)

if __name__ == '__main__':
    app.run(debug=True)
