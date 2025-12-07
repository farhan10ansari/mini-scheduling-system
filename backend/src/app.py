from flask import Flask
from flask_smorest import Api
from flask_cors import CORS

from routes.reference import reference_bp
from routes.schedule import schedule_bp

# Initialize Flask app
app = Flask(__name__)
CORS(app)

app.config["API_TITLE"] = "Scheduling API"
app.config["API_VERSION"] = "v1"
app.config["OPENAPI_VERSION"] = "3.0.3"


# Api documentation configuration (Swagger UI) - Served at /swagger-ui
app.config["OPENAPI_URL_PREFIX"] = "/"
app.config["OPENAPI_SWAGGER_UI_PATH"] = "/swagger-ui"
app.config["OPENAPI_SWAGGER_UI_URL"] = "https://cdn.jsdelivr.net/npm/swagger-ui-dist/"

api = Api(app)

# Registering the blueprints
api.register_blueprint(reference_bp)
api.register_blueprint(schedule_bp)

if __name__ == "__main__":
    # Run the Flask app
    app.run(debug=True, port=5000)
