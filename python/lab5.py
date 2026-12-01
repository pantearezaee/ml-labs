import numpy as np

def rbf(A, B, gamma):
    distances = ((A[:, None, :] - B[None, :, :]) ** 2).sum(axis=-1)
    return np.exp(-gamma * distances)

X = np.array([[-1,-1], [-1,1], [1,-1], [1,1]])
y = np.array([-1, 1, 1, -1])
K = rbf(X, X, gamma=1)
alpha = np.linalg.solve(K + 0.1 * np.eye(len(X)), y)
X_test = np.array([[-.8, .9], [.9, .8]])
print("scores on new points:", rbf(X_test, X, gamma=1) @ alpha)
