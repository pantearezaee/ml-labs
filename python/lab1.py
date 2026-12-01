import numpy as np

def predict_knn(X, y, point, k):
    squared_distances = ((X - point) ** 2).sum(axis=1)
    neighbors = np.argsort(squared_distances, kind="stable")[:k]
    return np.bincount(y[neighbors]).argmax()

X = np.array([[1.0], [2.0], [4.0], [8.0]])
y = np.array([0, 0, 1, 1])
for k in (1, 3):
    print(k, predict_knn(X, y, np.array([3.2]), k))
