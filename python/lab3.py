import numpy as np

X = np.array([[0.0], [1.0], [2.0], [3.0]])
y = np.array([1.0, 3.0, 5.0, 7.0])
Xc, yc = X - X.mean(axis=0), y - y.mean()
for strength in (0.0, 1.0, 5.0):
    gram = Xc.T @ Xc + strength * np.eye(X.shape[1])
    w = np.linalg.solve(gram, Xc.T @ yc)
    bias = y.mean() - X.mean(axis=0) @ w
    print(strength, w, bias, "MSE:", np.mean((X @ w + bias - y) ** 2))
