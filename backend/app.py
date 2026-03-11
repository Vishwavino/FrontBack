from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

bookings = []
reviews = []
members = []

# Trainer API
@app.route("/trainers")
def trainers():

    data = [
        {"name":"Arun","speciality":"Strength"},
        {"name":"Rahul","speciality":"Cardio"},
        {"name":"Vikram","speciality":"Crossfit"}
    ]

    return jsonify(data)


# Booking API
@app.route("/booking", methods=["POST"])
def booking():

    data = request.json
    bookings.append(data)

    return {"message":"Booking Successful"}


# Reviews API
@app.route("/reviews", methods=["GET","POST"])
def review():

    if request.method == "POST":

        data = request.json
        reviews.append(data)

        return {"message":"Review Added"}

    return jsonify(reviews)


# Membership API
@app.route("/membership", methods=["POST"])
def membership():

    data = request.json
    members.append(data)

    return {"message":"Membership Registered"}


# Contact API
@app.route("/contact", methods=["POST"])
def contact():

    data = request.json

    return {"message":"Message Sent Successfully"}


if __name__ == "__main__":
    app.run(debug=True)

@app.route("/contact", methods=["POST"])
def contact():

    data = request.json

    print("New Message:", data)

    return {"message":"Message Received"}   