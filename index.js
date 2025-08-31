const express = require('express');
const model = require("./model,"); 

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json("HELLO FROM EXPRESS");
});

app.get('/api/student', (req, res) => {
    model.findall()
        .then(students => {
            res.json(students);
        })
        .catch(() => {
            res.status(500).json({
                message: "could not find the students"
            });
        });
});

// Get one student by id
app.get('/api/students/:id', (req, res) => {
    let id = req.params.id; 

    model.findById(id)
        .then(student => {
            console.log(student);
            if (!student) {
                res.status(404).json({ message: `student ${id} not found` });
            } else {
                res.json(student);
            }
        })
        .catch(() => {
            res.status(500).json({ message: "Error retrieving student" });
        });
});

// Add new student
app.post('/api/students/', (req, res) => {  
    let body = req.body;
    console.log(body);
    if (!body.name) {
        res.status(400).json({ message: 'name is required' });
    } else {
        model.add_studentid(body)
            .then(student => {
                res.status(200).json(student);
            })
            .catch(() => {
                res.status(500).json({ message: "Error adding student" });
            });
    }
});

//update student
app.put('/api/students/:id', async (req, res) => {
    let id = req.params.id;
            let body = req.body;    


try {
let newStudent = await model.update(id, body);
if (newStudent===null) {
    res.status(404).json({ message: `student ${id} not found` });
    return 
} else {
  res.status(200).json( newStudent);
}

    
} catch (err) {
        res.status(500).json({ message: "coud not  updating student" });
    
}
    // 
     

}
);




//delete student
app.delete('/api/students/:id', (req, res) => {
    let id = req.params.id;
    model.deleteStudent(id)

        .then(student => {
          
                res.status(404).json(student);
        
        }
        )

        .catch(() => {
console.log(" Could Not deleting studen");
        }
        );
    });

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
