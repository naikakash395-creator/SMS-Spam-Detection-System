# MLT Project — Report and Viva Notes

## Abstract
SMS (Short Message Service) is widely used for personal and business communication. Unwanted messages may contain advertisements, fake offers, suspicious links or fraudulent requests. This project develops an SMS Spam Detection System using machine learning. The system processes message text, converts it into numerical features using Term Frequency–Inverse Document Frequency (TF-IDF), and classifies it using the Multinomial Naive Bayes algorithm. A web interface allows users to enter a message and view the predicted class and estimated probability. The model is evaluated using accuracy, precision, recall and F1-score.

## Problem statement
Manual identification of spam messages is time-consuming, and suspicious messages can look similar to genuine messages. An automated text-classification system can assist users by identifying patterns associated with spam.

## Objectives
1. Build a text classification model for SMS messages.
2. Preprocess and represent text using TF-IDF.
3. Train a Multinomial Naive Bayes classifier.
4. Provide a simple web interface for message testing.
5. Evaluate the model using standard classification metrics.

## Modules
1. Dataset loading
2. Text feature extraction
3. Model training and testing
4. SMS prediction
5. Result display and scan history

## Important concepts for viva
**What is spam?** An unsolicited or unwanted message, often promotional or deceptive.

**What is ham?** A genuine, non-spam message.

**What is machine learning?** A method in which a computer learns patterns from examples and uses them to make predictions.

**What is TF-IDF?** A numerical method that represents text using word importance. A word gets a higher score when it is frequent in one message but less common across the whole dataset.

**What is Naive Bayes?** A probabilistic classification algorithm based on Bayes' theorem. It makes a simplifying assumption that features are conditionally independent given the class.

**Why Multinomial Naive Bayes?** It is efficient and commonly used for word-count or text-feature classification tasks.

**What is a training set?** The portion of labelled data used to teach the model.

**What is a test set?** Unseen data used to estimate how well the trained model performs.

**Accuracy:** Correct predictions divided by all predictions.

**Precision:** Of the messages predicted as spam, the proportion that are actually spam.

**Recall:** Of all actual spam messages, the proportion correctly detected.

**F1-score:** The harmonic mean of precision and recall.

## Dataset reference
Almeida, T. & Hidalgo, J. (2011). SMS Spam Collection [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CC84
