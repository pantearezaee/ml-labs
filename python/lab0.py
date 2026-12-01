import numpy as np

rng = np.random.default_rng(42)
centers = np.array([[0, 0], [1, 1]])
y = np.repeat([0, 1], 100)
X = centers[y] + rng.normal(size=(len(y), 2)) * np.array([0.2, 1.0])[y, None]
mask = rng.random(len(y)) < 0.1
noisy = y.copy()
noisy[mask] = 1 - noisy[mask]
print(X.shape, noisy.shape, "realized noise:", mask.mean())
