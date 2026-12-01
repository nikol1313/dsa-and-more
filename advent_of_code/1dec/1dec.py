import math
from collections import defaultdict

# First day of aoc.
# last year i only managed to do couple of levels but this year i want to finish
# first problem is always simple:
# we get input numbers , we need to find three most commond numbers and multipluy on each other
# to get the answer.

# Part one.

input = 'input.txt'
def commonThree(input):
    # open the file input.txt
    with open(input, 'r') as inp:
        # read the data and remove new lines to clean input
        read_data = inp.read().splitlines()

    # my aproach is defaultdict ofc cuz we can store every num and how many times we encountered
    store = defaultdict(int)

    # we take every num and put in our stored variable and count
    for num in read_data:
        store[num] += 1
    # we sort the nums in reverse order using simple lambda func 
    sorted_nums = sorted(store.items(), key= lambda xy: xy[1], reverse=True)

    # i found this .prod function in docs which lets us mulitply every num in list on eachother
    # using list comprehersion we take out the keys and last 3 nums using the slicing [:3] first 3
    sum = math.prod([int(num) for num, _ in sorted_nums[:3]])
    return sum

print(commonThree(input))

# Part two. 

# in part two we needed to find the least three common numbers and multiply on each other
# lmao that mean i only need to remove "reverse=True" from the part one to get the answer
# instead of reversing in descanding order we simply order them in ascending order and get first 3
# which is the answer.


