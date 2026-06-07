# Syntax Highlighting Test

A fenced code block per language registered in `languageMap`
([webview/src/helpers/codeBlocks.ts](../webview/src/helpers/codeBlocks.ts)).
Each snippet exercises a mix of token types — keywords, strings, numbers,
comments, functions, types, and operators — so theme colors are easy to compare.

Also exercises **bold**, *italic*, ~~strikethrough~~, `inline code`, a
[link](https://example.com), and a > blockquote, plus headings, all of which
are colored by the same `highlightStyle`.

---

## JavaScript (`js`)

```javascript
// Fibonacci with memoization
const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1) + fib(n - 2);
  memo.set(n, result);
  return result;
}

const nums = [0, 1, 2, 3, 4].map((i) => fib(i));
console.log(`fib(10) = ${fib(10)}`, nums, true, null);
```

## TypeScript (`ts`)

```typescript
interface User {
  id: number;
  name: string;
  roles: readonly string[];
}

type Result<T> = { ok: true; value: T } | { ok: false; error: Error };

async function loadUser(id: number): Promise<Result<User>> {
  try {
    const res = await fetch(`/api/users/${id}`);
    return { ok: true, value: (await res.json()) as User };
  } catch (e) {
    return { ok: false, error: e as Error };
  }
}
```

## TSX (`tsx`)

```tsx
import { useState } from 'react';

export function Counter({ start = 0 }: { start?: number }) {
  const [count, setCount] = useState<number>(start);
  return (
    <button className="counter" onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  );
}
```

## JSX (`jsx`)

```jsx
const Greeting = ({ name }) => (
  <div className="greeting">
    <h1>Hello, {name || 'world'}!</h1>
  </div>
);
```

## Python (`py`)

```python
from dataclasses import dataclass


@dataclass
class Point:
    x: float
    y: float

    def distance(self, other: "Point") -> float:
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5


points = [Point(0, 0), Point(3, 4)]
print(f"distance = {points[0].distance(points[1]):.2f}")  # 5.00
```

## Java (`java`)

```java
import java.util.List;
import java.util.stream.Collectors;

public class Greeter {
    private static final String PREFIX = "Hello, ";

    public List<String> greetAll(List<String> names) {
        return names.stream()
            .filter(n -> !n.isBlank())
            .map(n -> PREFIX + n + "!")
            .collect(Collectors.toList());
    }
}
```

## C# (`csharp`)

```csharp
using System;
using System.Collections.Generic;

namespace Demo
{
    public record Money(decimal Amount, string Currency)
    {
        public override string ToString() => $"{Amount:0.00} {Currency}";
    }

    public static class Program
    {
        public static void Main()
        {
            var wallet = new List<Money> { new(9.99m, "USD"), new(5m, "EUR") };
            foreach (var m in wallet)
                Console.WriteLine(m);
        }
    }
}
```

## C / C++ (`swift` mapping uses the cpp grammar)

```cpp
#include <iostream>
#include <vector>

template <typename T>
T sum(const std::vector<T>& xs) {
    T total = 0;
    for (const auto& x : xs) total += x;
    return total;
}

int main() {
    std::vector<int> v = {1, 2, 3, 4};
    std::cout << "sum = " << sum(v) << '\n';
    return 0;
}
```

## Rust (`rs`)

```rust
use std::collections::HashMap;

#[derive(Debug)]
struct Cache {
    store: HashMap<String, i64>,
}

impl Cache {
    fn new() -> Self {
        Cache { store: HashMap::new() }
    }

    fn get_or_insert(&mut self, key: &str, value: i64) -> i64 {
        *self.store.entry(key.to_string()).or_insert(value)
    }
}

fn main() {
    let mut cache = Cache::new();
    println!("{}", cache.get_or_insert("answer", 42));
}
```

## Go (`go`)

```go
package main

import (
	"fmt"
	"strings"
)

func greet(names []string) string {
	var b strings.Builder
	for i, name := range names {
		if i > 0 {
			b.WriteString(", ")
		}
		fmt.Fprintf(&b, "Hello %s", name)
	}
	return b.String()
}

func main() {
	fmt.Println(greet([]string{"Ada", "Linus"}))
}
```

## SQL (`sql`)

```sql
-- Top 5 customers by revenue in 2025
SELECT
    c.id,
    c.name,
    SUM(o.total) AS revenue
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id
WHERE o.created_at >= '2025-01-01'
GROUP BY c.id, c.name
HAVING SUM(o.total) > 1000.00
ORDER BY revenue DESC
LIMIT 5;
```

## HTML (`html`)

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Demo</title>
  </head>
  <body>
    <!-- greeting -->
    <h1 class="title" data-id="42">Hello, world!</h1>
    <a href="https://example.com">link</a>
  </body>
</html>
```

## CSS (`css`)

```css
:root {
  --accent: #61afef;
}

.card {
  display: flex;
  gap: 0.5rem;
  color: var(--accent, #fff);
  background: rgba(0, 0, 0, 0.5);
  transition: transform 200ms ease-in-out;
}

.card:hover {
  transform: scale(1.05);
}
```

## JSON (`json`)

```json
{
  "name": "meo",
  "version": "0.1.23",
  "private": true,
  "keywords": ["markdown", "editor"],
  "engines": { "vscode": "^1.97.0" },
  "active": true,
  "rating": 4.8,
  "deprecated": null
}
```

## Shell / Bash (`bash`)

```bash
#!/usr/bin/env bash
set -euo pipefail

NAME="${1:-world}"
count=0

for file in ./*.md; do
  if [[ -f "$file" ]]; then
    echo "Processing $file"
    count=$((count + 1))
  fi
done

echo "Done: $count files for $NAME"
```

## Power Query / M (`m`)

```m
let
    Source = Csv.Document(File.Contents("data.csv"), [Delimiter=","]),
    Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Filtered = Table.SelectRows(Promoted, each [Amount] > 100 and [Active] = true),
    // running total
    Added = Table.AddColumn(Filtered, "Note", each "row: " & Text.From([Amount]))
in
    Added
```

## Markdown (`md`)

```markdown
# Heading

Some **bold**, *italic*, and `inline code`.

- list item one
- list item two

> A blockquote.

[A link](https://example.com)
```

## Mermaid (rendered diagram, not a code language)

```mermaid
flowchart LR
    A[Start] --> B{Has theme?}
    B -- Yes --> C[Apply colors]
    B -- No --> D[Use defaults]
    C --> E[Render]
    D --> E
```

## Unknown language (`plaintext` — should render with no token colors)

```plaintext
This block has no registered grammar, so it should appear
in a single foreground color with no syntax highlighting.
```
