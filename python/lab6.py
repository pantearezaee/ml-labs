import numpy as np

rng = np.random.default_rng(42)
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([[0], [1], [1], [0]])
W1, W2 = rng.normal(0, .8, (2,4)), rng.normal(0, .8, (4,1))
b1, b2 = np.zeros(4), np.zeros(1)
lr = 0.3
for epoch in range(3000):
    H = np.tanh(X @ W1 + b1)
    z = H @ W2 + b2
    p = np.exp(-np.logaddexp(0, -z))
    dz = (p - y) / len(X)
    dH = (dz @ W2.T) * (1 - H ** 2)
    dW1, dW2 = X.T @ dH, H.T @ dz
    W1 -= lr * dW1
    W2 -= lr * dW2
    b1 -= lr * dH.sum(axis=0)
    b2 -= lr * dz.sum(axis=0)
    if epoch % 500 == 0:
        print(epoch, np.mean(np.logaddexp(0, z) - y * z))
print("training predictions:", ((np.tanh(X @ W1 + b1) @ W2 + b2) >= 0).ravel().astype(int))
