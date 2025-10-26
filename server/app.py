import gradio as gr
import utils

# Load your trained model artifacts
utils.load_saved_artifacts()

def predict_home_price_ui(total_sqft, location, bhk, bath):
    try:
        price = utils.get_estimated_price(location, float(total_sqft), int(bhk), int(bath))
        return f"Estimated Price: ₹ {round(price, 2)} Lakhs"
    except Exception as e:
        return f"Error: {str(e)}"

# Gradio Interface
demo = gr.Interface(
    fn=predict_home_price_ui,
    inputs=[
        gr.Number(label="Total Sqft"),
        gr.Dropdown(choices=utils.get_location_names(), label="Location"),
        gr.Slider(1, 5, step=1, label="BHK"),
        gr.Slider(1, 5, step=1, label="Bath")
    ],
    outputs="text",
    title="Home Price Prediction",
    description="Predict home prices based on area, location, BHK, and bathrooms."
)

demo.launch()
