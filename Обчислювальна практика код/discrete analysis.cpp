#include <iostream>
#include <vector>

using namespace std;

int main() 
{
    int n = 8;
    
    vector<vector<int>> matrix = 
    {
        {0, 1, 0, 1, 0, 0, 0, 0},
        {0, 0, 1, 0, 0, 0, 1, 0},
        {0, 0, 0, 0, 1, 0, 0, 0},
        {0, 0, 0, 0, 0, 1, 0, 0},
        {0, 0, 0, 1, 0, 0, 0, 1},
        {1, 0, 0, 0, 0, 0, 0, 0},
        {0, 0, 1, 0, 0, 1, 0, 0},
        {0, 0, 1, 0, 0, 0, 1, 0}
    };

    int start = 0;  // v1
    int target = 7; // v8

    vector<int> dist(n, -1);
    vector<int> parent(n, -1);
    
    // емумуляція черги через звичайний вектор
    vector<int> q;
    int head = 0; // вказівник на поточний елемент у черзі

    // додаємо стартову вершину в чергу
    q.push_back(start);
    dist[start] = 0;

    while (head < q.size()) 
    {
        int current = q[head]; // беремо елемент з голови
        head++;               

        if (current == target) 
        {
            break;
        }

        for (int neighbor = 0; neighbor < n; ++neighbor) 
        {
            if (matrix[current][neighbor] == 1 && dist[neighbor] == -1) 
            {
                dist[neighbor] = dist[current] + 1;
                parent[neighbor] = current;
                q.push_back(neighbor); 
            }
        }
    }
    
    if (dist[target] == -1) 
    {
        cout << "Шляху з вершини v1 у вершину v8 не існує." << endl;
    } 
    else 
    {
        // шлях від кінця до початку
        vector<int> path;
        
        for (int v = target; v != -1; v = parent[v]) 
        {
            path.push_back(v);
        }
        
        cout << "Мінімальна відстань: " << dist[target] << endl;
        cout << "Мінімальний шлях: ";
        
        for (int i = path.size() - 1; i >= 0; --i) 
        {
            cout << "v" << (path[i] + 1);
            
            if (i > 0) 
            {
                cout << " -> ";
            }
        }
        cout << endl;
    }

    return 0;
}