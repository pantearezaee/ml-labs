import numpy as np
from sklearn.datasets import make_classification, make_regression
from sklearn.linear_model import Lasso
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=250, random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=42, stratify=y)
for depth in (1, 3, None):
    tree = DecisionTreeClassifier(max_depth=depth, random_state=42).fit(X_tr, y_tr)
    print(depth, "leaves:", tree.get_n_leaves(), "test accuracy:", tree.score(X_te, y_te))
X, y = make_regression(n_samples=150, n_features=10, n_informative=2, random_state=42)
for strength in (.1, 1, 10):
    model = Lasso(alpha=strength).fit(X, y)
    print(strength, "nonzero weights:", np.count_nonzero(model.coef_))
