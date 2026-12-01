import numpy as np
from sklearn.model_selection import train_test_split

def sigmoid(z):
    return np.exp(-np.logaddexp(0, -z))

def optimal_gd_learning_rate(X):
    smoothness = np.linalg.norm(X, ord=2) ** 2 / (4 * len(X))
    return 1 / smoothness if smoothness else 1.0

def train_logreg_gd(X, y, iterations=400, tolerance=1e-8):
    w = np.zeros(X.shape[1])
    rate = optimal_gd_learning_rate(X)
    losses = []
    for _ in range(iterations):
        z = X @ w
        losses.append(np.mean(np.logaddexp(0, z) - y * z))
        gradient = X.T @ (sigmoid(z) - y) / len(y)
        if np.linalg.norm(gradient) < tolerance:
            break
        w -= rate * gradient
    z = X @ w
    losses.append(np.mean(np.logaddexp(0, z) - y * z))
    return w, losses

def predict_logreg(X, w):
    p = sigmoid(X @ w)
    return (p >= 0.5).astype(int), np.maximum(p, 1 - p)

rng = np.random.default_rng(42)
y = np.repeat([0, 1], 100)
data = np.vstack([rng.normal(0, .2, (100, 2)), rng.normal(1, 1, (100, 2))])
mask = rng.random(len(y)) < .1
y[mask] = 1 - y[mask]
X = np.column_stack((np.ones(len(data)), data))
X_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=42)
w, losses = train_logreg_gd(X_train, y_train)
predictions, confidence = predict_logreg(X_test, w)
print("loss:", losses[0], "->", losses[-1])
print("test error:", np.mean(predictions != y_test))
for threshold in (.5, .7, .9):
    keep = confidence >= threshold
    print(threshold, "coverage:", keep.mean(), "error:",
          np.mean(predictions[keep] != y_test[keep]) if keep.any() else "undefined")
