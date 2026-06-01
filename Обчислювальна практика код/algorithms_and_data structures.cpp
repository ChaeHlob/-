#include <iostream>
#include <cstdlib> 
#include <ctime>   

using namespace std;

//Структура елемента списку
struct List_2 
{
    int info;        
    List_2* next;    
    List_2* prev;    
};

//Функція для створення списку
void createList(List_2*& first, List_2*& last, int& min_val, int& max_val) 
{
    int N;
    cout << "Введіть кількість елементів списку (N): ";
    cin >> N;
    if (N <= 0) 
    {
        cout << "Кількість елементів повинна бути більшою за 0.\n";
        return;
    }

    cout << "Введіть мінімальну межу діапазону: ";
    cin >> min_val;
    cout << "Введіть максимальну межу діапазону: ";
    cin >> max_val;
    
    if (min_val > max_val) 
    {
        int temp = min_val;
        min_val = max_val;
        max_val = temp;
    }

    // Очищення старого списку перед створенням нового
    List_2* current = first;
    while (current != nullptr) 
    {
        List_2* nextNode = current->next;
        delete current;
        current = nextNode;
    }

    first = last = nullptr;

    // Генерація першого елемента 
    List_2* P = new List_2;
    P->info = min_val + rand() % (max_val - min_val + 1);
    P->next = P->prev = nullptr;
    first = last = P;

    // Додавання решти елементів за принципом стеку
    for (int i = 1; i < N; i++) 
    {
        P = new List_2;
        P->info = min_val + rand() % (max_val - min_val + 1);
        P->prev = first->prev;
        P->next = first;
        first->prev = P;
        first = P;
    }
    cout << "Список успішно згенеровано.\n";
}

//Перегляд списку у двох напрямках 
void printList(List_2* first, List_2* last) 
{
    if (first == nullptr) 
    {
        cout << "Помилка: список порожній.\n";
        return;
    }

    cout << "Прямий напрямок (first -> last): ";
    List_2* P = first;
    while (P != nullptr) 
    {
        cout << P->info << " ";
        P = P->next;
    }
    cout << "\n";

    cout << "Зворотний напрямок (last -> first): ";
    P = last;
    while (P != nullptr) 
    {
        cout << P->info << " ";
        P = P->prev;
    }
    cout << "\n";
}

//Пошук усіх входжень елемента із заданим ключем
void searchAllOccurrences(List_2* first) 
{
    if (first == nullptr) 
    {
        cout << "Помилка: список порожній.\n";
        return;
    }

    int X;
    cout << "Введіть ключ для пошуку: ";
    cin >> X;

    int k = 0;     
    int i = 1;     
    List_2* P = first;

    while (P != nullptr) 
    {
        if (P->info == X) 
        {
            cout << "Елемент " << X << " знайдено в позиції " << i << "\n";
            k++;
        }
        P = P->next;
        i++;
    }

    if (k > 0) 
    {
        cout << "Усього встановлено " << k << " входжень.\n";
    } 
    else 
    {
        cout << "Елементи, які відповідають заданому критерію, не знайдені.\n";
    }
}

//Вставка нового елемента в задану позицію 
void insertAtPosition(List_2*& first, List_2*& last) 
{
    List_2* Q = new List_2;

    cout << "Введіть значення нового елемента (число): ";
    cin >> Q->info;

    int Pos;
    cout << "Введіть цільову позицію для вставки: ";
    cin >> Pos;

    List_2* P = first;

    //Вставка в порожній список
    if (P == nullptr) 
    {
        Q->next = Q->prev = nullptr;
        first = last = Q;
        cout << "Список був порожній. Елемент вставлено як єдиний.\n";
        return;
    }

    //Вставка на початок списку
    if (Pos <= 1) 
    {
        Q->prev = nullptr;
        Q->next = first;
        first->prev = Q;
        first = Q;
        cout << "Елемент успішно вставлено на початок списку.\n";
        return;
    }

    //Пошук позиції всередині або в кінці списку
    int current_pos = 1;
    while (P->next != nullptr && current_pos < Pos - 1) 
    {
        P = P->next;
        current_pos++;
    }

    //Перебудова вказівників для двозв'язного списку
    Q->next = P->next;
    Q->prev = P;
    
    if (P->next != nullptr) 
    {
        P->next->prev = Q;
    } 
    else 
    {
        last = Q; // Якщо в самий кінець
    }
    
    P->next = Q;
    cout << "Елемент успішно вставлено.\n";
}

//Видалення елемента із заданим значенням інформаційного поля
void deleteByValue(List_2*& first, List_2*& last) 
{
    if (first == nullptr) 
    {
        cout << "Помилка: список порожній, видалення неможливе.\n";
        return;
    }

    int X;
    cout << "Введіть значення для видалення: ";
    cin >> X;

    List_2* P = first;
    while (P != nullptr && P->info != X) 
    {
        P = P->next;
    }

    if (P == nullptr) 
    {
        cout << "Елементи, які відповідають заданим критеріям, не знайдені.\n";
        return;
    }

    if (P == first && P == last) 
    { 
        first = last = nullptr;
    }
    else if (P == first) 
    {       
        first->next->prev = nullptr;
        first = first->next;
    } 
    else if (P == last) 
    {        
        P->prev->next = nullptr;
        last = P->prev;
    } 
    else 
    {                       
        P->next->prev = P->prev;
        P->prev->next = P->next;
    }

    delete P;
    cout << "Елемент зі значенням " << X << " успішно видалено.\n";
}

int main() 
{
    // = генератора випадкових чисел 
    srand(time(nullptr));

    List_2* first = nullptr;
    List_2* last = nullptr;
    int min_val = 0, max_val = 100; 

    int choice;
    do 
    {
        cout << "\n--- МЕНЮ КЕРУВАННЯ СПИСКОМ ---\n";
        cout << "1. Створення списку (випадкові числа)\n";
        cout << "2. Перегляд списку в двох напрямках\n";
        cout << "3. Пошук усіх входжень за ключем\n";
        cout << "4. Вставка елемента (задати число та позицію)\n";
        cout << "5. Видалення елемента за значенням\n";
        cout << "0. Вихід\n";
        cout << "Оберіть дію: ";
        cin >> choice;

        switch (choice) 
        {
            case 1: createList(first, last, min_val, max_val); break;
            case 2: printList(first, last); break;
            case 3: searchAllOccurrences(first); break;
            case 4: insertAtPosition(first, last); break; 
            case 5: deleteByValue(first, last); break;
            case 0: cout << "Завершення роботи.\n"; break;
            default: cout << "Некоректний вибір. Спробуйте знову.\n";
        }
    } while (choice != 0);

    // Фінальне очищення пам'яті 
    while (first != nullptr) 
    {
        List_2* temp = first->next;
        delete first;
        first = temp;
    }

    return 0;
}