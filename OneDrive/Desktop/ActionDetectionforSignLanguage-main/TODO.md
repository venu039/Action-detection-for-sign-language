 # TODO for Expanding Sign Language Detection

## Completed Tasks
- [x] Update actions array in real_time_detection.py to include new words: 'yes', 'no', 'how are you', 'good', 'sorry', 'please', 'bad', 'had lunch'
- [x] Add more colors for visualization (11 colors for 11 actions)
- [x] Create collect_data.py script for gathering training data for all actions
- [x] Create train_model.py script for retraining the LSTM model with expanded dataset
- [x] Update real_time_detection.py to load the new model weights ('action_expanded.h5')
- [x] Reduce sequence length from 30 to 5 frames for faster data collection and training

## Execution Steps
- [ ] Run collect_data.py to collect 5 sequences for each of the 11 actions (user must perform signs in front of camera)
- [ ] Run train_model.py to train the LSTM model with the collected data (2000 epochs, may take time)
- [ ] Run real_time_detection.py to test the trained model in real-time detection

## Notes
- Data collection: For each action, perform the sign naturally for about 5 frames (0.5 seconds) per sequence, 30 times.
- Training: Monitor the accuracy in the output; aim for high categorical accuracy.
- Testing: Run real_time_detection.py and verify detection of new signs.
