from flask import Flask, render_template, request
app = Flask(__name__)

@app.route('/')
def home():
    return ("HW!")

@app.route('/go/<jsName>',methods=["GET"])
def go(jsName):
    pass
    p = request.args
    return render_template("index.html", jsName=jsName, params=p)

@app.route('/demo1')
def demo1():
    pass
    return render_template("horses.html")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
