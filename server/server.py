from flask import Flask,request,jsonify 
import utils 
app = Flask(__name__) 

@app.route('/get_location_name')

def get_location_name(): 
    response = jsonify({ 'location':utils.get_location_names() }) 
    response.headers.add('Access-Control-Allow-Origin','*') 
    return response 

@app.route('/predict_home_price',methods=['POST']) 

def predict_home_price(): 
    data = request.get_json() 
    total_sqft = float(data['total_sqft']) 
    location = data['location'] 
    bhk = int(data['bhk']) 
    bath = int(data['bath']) 
    
    response = jsonify({ 'estimated_price': utils.get_estimated_price(location, total_sqft, bhk, bath) }) 
    return response 

if __name__ == "__main__": 
    utils.load_saved_artifacts() 
    print("starting python flash server for Home Price Prediction...") 
    
app.run()