# SMS Shield — SMS Spam Detection System

A college mini-project web application that classifies SMS text as **SPAM** or **NOT SPAM** using a machine-learning pipeline.

## Technology used
- Python
- Flask (web application)
- Pandas (dataset handling)
- Scikit-learn
- TF-IDF Vectorizer (text feature extraction)
- Multinomial Naive Bayes (classification)
- HTML, CSS and JavaScript (frontend)

## Dataset
The app downloads the public **UCI SMS Spam Collection** automatically the first time it starts. It contains 5,574 labelled English SMS messages (ham = genuine, spam = spam). Dataset source: https://archive.ics.uci.edu/dataset/228/sms+spam+collection

Please acknowledge the dataset in your report:
Almeida, T. & Hidalgo, J. (2011). *SMS Spam Collection* [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CC84

## Run on Windows (Lenovo Legion / any Windows laptop)

1. Install Python 3.10 or newer from https://www.python.org/downloads/. During installation, tick **Add Python to PATH**.
2. Extract this ZIP file.
3. Open the extracted `SMS_Spam_Detection_System` folder.
4. Click the folder address bar, type `cmd`, and press Enter.
5. Run these commands:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

6. Wait for the first-time dataset download and model training to finish.
7. Open this address in Chrome or Brave: **http://127.0.0.1:5000**

To stop the server, press `Ctrl + C` in the terminal.

## How the machine-learning workflow works
1. Load the labelled SMS dataset.
2. Split it into training data (80%) and test data (20%), using stratification.
3. Convert text into numerical TF-IDF features, including single words and two-word phrases.
4. Train a Multinomial Naive Bayes classifier.
5. Predict whether a new SMS is spam or genuine.
6. Evaluate the model on the held-out test set using accuracy, precision, recall and F1-score.

The displayed confidence is the classifier's estimated class probability. It is not a guarantee that a message is safe.

## Project limitations
- The original dataset is English-language and older; newer scams, local-language SMS and Indian message patterns may be underrepresented.
- The application does not connect to your phone's SMS inbox. Messages are checked only when pasted into the web page.
- The scan history is held in the current browser page and is cleared when the page is refreshed.

## Suggested project explanation
**Objective:** To develop a machine-learning-based system that identifies unwanted SMS messages and helps users recognise potentially fraudulent messages.

**Algorithm:** Multinomial Naive Bayes.

**Feature extraction:** TF-IDF.

**Output:** SPAM or NOT SPAM, with estimated probabilities.

**Future enhancement:** Add an Indian SMS dataset, multilingual text support, explainable features and optional SMS inbox integration with user permission.
